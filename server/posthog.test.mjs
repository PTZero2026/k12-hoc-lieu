import test from "node:test";
import assert from "node:assert/strict";
import {once} from "node:events";
import {readFile} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import {buildConfig,configure,loadConfig,relay} from "./posthog.mjs";
import schema from "../assets/analytics-events.js";

const settings={enabled:true,siteOrigin:"https://k12.vnest.vn",retentionDays:30,consentVersion:1,
  release:"english-1",host:"https://eu.i.posthog.com",projectToken:"phc_example_only"};
const event={run:randomUUID(),grade:6,flow:"daily",lesson:20,step:"use",turn:4,
  seq:1,event:"step_completed",outcome:"guided",source:"adult",seen:false};
const consent=configure(settings).public.policy;
const data=(...events)=>({policy:consent,events});
async function local(t,config=configure(settings),response=()=>new Response(null,{status:200})) {
  const calls=[];
  const server=relay(config,async (url,options)=>{
    calls.push({url,...options,body:JSON.parse(options.body)});
    return response();
  });
  server.listen(0,"127.0.0.1");
  await once(server,"listening");
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base="http://127.0.0.1:"+server.address().port;
  const post=(payload,headers={})=>fetch(base+"/api/english-events",{method:"POST",headers:{
    Origin:settings.siteOrigin,"Content-Type":"application/json",...headers},
    body:typeof payload==="string" ? payload : JSON.stringify(payload)});
  return {calls,post,config:()=>fetch(base+"/assets/analytics-config.json")};
}

test("PostHog is off with absent settings, explicit opt-out or a static site",async t=>{
  const off=buildConfig("model=something");
  assert.deepEqual(await loadConfig(new URL("./missing-posthog-file",import.meta.url)),off);
  assert.deepEqual(buildConfig("posthog_enabled=false\nposthog_endpoint=https://example.org\nposthog_key=phc_example_only"),off);
  assert.deepEqual(off.public,{enabled:false});
  assert.deepEqual(JSON.parse(await readFile(new URL("../assets/analytics-config.json",import.meta.url))),off.public);
  const api=await local(t,off);
  assert.deepEqual(await (await api.config()).json(),off.public);
  assert.equal((await api.post(data(event))).status,404);
  assert.equal(api.calls.length,0);
});

test("validate explicit project settings, notice version and region",()=>{
  for(const partial of [{enabled:"yes"},{host:"http://example.com"},{host:"https://example.com/?p=bad"},
    {host:"https://user:password@example.com"},{projectToken:""},{projectToken:"phx_example_only"},
    {siteOrigin:"https://k12.vnest.vn/english"},{siteOrigin:"http://k12.vnest.vn"},
    {retentionDays:0},{consentVersion:"1"},{release:"a name"}]) assert.throws(()=>configure({...settings,...partial}));
  for(const partial of [{host:"https://us.i.posthog.com"},{projectToken:"phc_second_project"},{retentionDays:7},{consentVersion:2}])
    assert.notEqual(configure({...settings,...partial}).public.policy,consent);
});

test("use only posthog_ settings from .env and support a custom ingestion origin or prefix",async t=>{
  const env="experimental_bearer_token=unrelated\nposthog_key='phc_example_only'\nposthog_endpoint=";
  for (const path of ["","/","/batch/","/proxy/","/proxy/batch"]) {
    const c=buildConfig(env+"https://stats.example.org"+path);
    assert.equal(c.siteOrigin,settings.siteOrigin);
    assert.equal(c.public.region,"CUSTOM");
    assert.equal(c.public.retentionDays,null);
    assert.doesNotMatch(JSON.stringify(c.public),/unrelated|phc_|example\.org/);
    assert(!JSON.stringify(c).includes("unrelated"));
    const api=await local(t,c);
    assert.equal((await api.post({policy:c.public.policy,events:[event]})).status,204);
    assert.equal(api.calls[0].url,"https://stats.example.org"+(path.startsWith("/proxy")?"/proxy":"")+"/batch/");
  }
  assert.deepEqual(buildConfig(env+settings.host+"/\nposthog_retention_days=30"),configure(settings));
  for (const source of ["posthog_enabled=yes","posthog_key=phc_example_only","posthog_endpoint=https://example.org",
    env+settings.host+"\nposthog_retention_days=unconfirmed"]) assert.throws(()=>buildConfig(source));
});

test("relay only forwards approved fields to the regional batch endpoint", async t=>{
  const api=await local(t), response=await api.config();
  assert.deepEqual(await response.json(),{enabled:true,policy:consent,region:"EU",retentionDays:30});
  assert.equal(response.headers.get("cache-control"),"no-store");
  const mission={...event,flow:"mission",step:"mission",turn:5,seq:2};
  const result=await api.post(data(event,mission),{"User-Agent":"student-device",Referer:"https://k12.vnest.vn/?ho-so=private",
    Cookie:"name=private","X-Forwarded-For":"192.0.2.7"});
  assert.equal(result.status,204);
  assert.equal(api.calls.length,1);
  const [request]=api.calls;
  assert.equal(request.url,settings.host+"/batch/");
  assert.deepEqual(request.headers,{"Content-Type":"application/json"});
  assert.equal(request.redirect,"error");
  assert.equal(request.body.api_key,settings.projectToken);
  assert.equal(request.body.batch.length,2);
  assert.equal(request.body.batch[1].properties.mission,5);
  const {run,event:name,...fields}=event;
  assert.deepEqual(request.body.batch[0],{event:name,properties:{
    ...fields,subject:"english",schema_version:1,release:settings.release,
    distinct_id:run,$process_person_profile:false,$geoip_disable:true}});
  assert.doesNotMatch(JSON.stringify(request),/student-device|private|192\.0\.2\.7|ho-so/);
});

test("discard a whole batch on unknown or private input, stale policy, oversized or invalid request",async t=>{
  const api=await local(t);
  for(const item of [{name:"An"},{audio:"data:"},{answers:[]},{url:"?ho-so=123"},{issue:"free text"},
    {lesson:25},{grade:10},{phase:"name"},{event:"$identify"},{run:"p-family"},{step:"42"},{seq:0},
    {turn:8},{event:"lesson_started"},{source:"private"},{outcome:1},{flow:"mission"},{flow:"dialogue"},
    {event:"__proto__"},{event:["step_completed"]},{flow:"constructor"}]) {
    assert.equal(schema.valid({...event,...item}),false);
    assert.equal((await api.post(data(event,{...event,...item}))).status,400);
  }
  for(const bad of ["no",data(),{...data(event),policy:"expired"},{...data(event),name:"private"},
    data(...Array(21).fill(event))]) assert.equal((await api.post(bad)).status,400);
  for(const headers of [{Origin:"https://example.com"},{DNT:"1"},{"Sec-GPC":"1"}])
    assert.equal((await api.post(data(event),headers)).status,403);
  assert.equal((await api.post(data(event),{"Content-Type":"text/plain"})).status,415);
  assert.equal((await api.post("x".repeat(13000))).status,413);
  assert.equal(api.calls.length,0);
});

test("a failed upstream never echoes a response or automatically resends",async t=>{
  for(const action of [()=>new Response("private",{status:500}),()=>{throw Error("private");}]) {
    const api=await local(t,configure(settings),action);
    const result=await api.post(data(event));
    assert.equal(result.status,502);
    assert.equal(await result.text(),"");
    assert.equal(api.calls.length,1);
  }
});
