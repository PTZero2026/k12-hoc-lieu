import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {randomUUID} from "node:crypto";
import vm from "node:vm";
import {buildConfig} from "./posthog.mjs";
import schema from "../assets/analytics-events.js";
import plan from "../english/tutor-plan.js";

const code=file=>readFileSync(new URL("../"+file,import.meta.url),"utf8");
const mockProject=buildConfig("posthog_endpoint=https://stats.example.org\nposthog_key=phc_for_testing");
const config=mockProject.public;
const day=86400000;
const id="local-only-child",key="k12.analytics.english.v1."+id;

// Run the real browser sources with synthetic time, storage and transport.
// A flush can race a tab switch, policy change or a pending network response.
function browser({settings=async()=>config,post=async()=>({ok:true})}={}) {
  let now=Date.UTC(2026,3,6,12);
  const storage=new Map(),calls=[],listeners={},timers=new Map();
  const on=(name,fn)=>listeners[name]=fn;
  const context=vm.createContext({
    crypto:{randomUUID},Date:{now:()=>now},navigator:{},AbortController,
    setTimeout:(fn,delay)=>{timers.set(fn,delay);return fn;},clearTimeout:fn=>timers.delete(fn),
    addEventListener:on,document:{addEventListener:on},
    localStorage:{getItem:k=>storage.get(k) ?? null,removeItem:k=>storage.delete(k)},
    fetch:async(url,options)=>{
      calls.push({url,options});
      if (url==="/assets/analytics-config.json") return {ok:true,json:settings};
      if (url==="/api/english-events") return post(options);
      throw Error("unexpected destination");
    },
  });
  context.window=context;
  for(const file of ["assets/analytics-events.js","assets/analytics.js","english/analytics.js"])
    vm.runInContext(code(file),context,{filename:file});
  const transport=context.K12Analytics;
  const begin=(flow="daily",resumed=false)=>context.EnglishAnalytics.begin(id,6,3,flow,resumed);
  const accept=(policy=config.policy)=>storage.set(key,JSON.stringify({policy,at:now}));
  transport.select(id);
  const batches=()=>calls.filter(c=>c.options.method==="POST").map(c=>JSON.parse(c.options.body));
  return {context,storage,listeners,transport,calls,accept,begin,batches,flush:listeners.pagehide,
    rows:()=>batches().flatMap(batch=>batch.events),now:()=>now,advance:ms=>now+=ms};
}

test("no activity or network before consent, on other profiles, privacy signals or blocked storage",async()=>{
  const b=browser();
  assert.equal(b.begin(),undefined);
  b.accept();
  b.transport.select("sibling");
  assert.equal(b.begin(),undefined);
  assert.equal(b.transport.start("sibling"),undefined);
  b.transport.select(id);
  b.context.navigator.doNotTrack="1";
  assert.equal(b.begin(),undefined);
  b.context.navigator.doNotTrack="0";
  b.context.navigator.globalPrivacyControl=true;
  assert.equal(b.begin(),undefined);
  b.context.navigator.globalPrivacyControl=false;
  b.context.localStorage.getItem=()=>{throw Error("storage disabled");};
  assert.equal(b.begin(),undefined);
  await b.flush();
  assert.deepEqual(b.calls,[]);
});

test("a queued or pending request cannot outlive consent, a profile change or a different policy",async()=>{
  for(const stop of [
    b=>b.transport.stop(id), b=>b.transport.select("sibling"),
    b=>b.listeners.storage({key}), b=>b.listeners.storage({key:null}),
    b=>b.storage.delete(key), b=>b.context.navigator.globalPrivacyControl=true,
  ]) {
    let resolve;
    const response=new Promise(done=>{resolve=done;});
    const b=browser({settings:()=>response});
    b.accept();
    const point=b.begin().step("listen");
    const flush=b.flush();
    await new Promise(done=>setImmediate(done));
    stop(b);
    resolve(config);
    await flush;
    point.mark(2,"choice");
    await b.flush();
    assert.deepEqual(b.batches(),[]);
  }
  const b=browser({post:options=>new Promise(resolve=>{
    options.signal.addEventListener("abort",()=>resolve({ok:false}));
  })});
  b.accept();
  b.begin().step("listen");
  const flush=b.flush();
  await new Promise(resolve=>setImmediate(resolve));
  b.transport.stop(id);
  await flush;
  assert.equal(b.calls.at(-1).options.signal.aborted,true);
  assert.equal(b.storage.has(key),false);
  assert.equal(b.begin(),undefined);
});

test("disable on stale consent or unavailable settings and never replay failed batches",async()=>{
  for(const settings of [
    async()=>({enabled:false}), async()=>({...config,region:"US"}),
    async()=>({...config,policy:"2"+config.policy.slice(1)}),
    async()=>{throw Error("offline");},
  ]) {
    const b=browser({settings});
    b.accept();
    b.begin().step("listen");
    await b.flush();
    assert.deepEqual(b.batches(),[]);
  }
  const b=browser({post:async()=>{throw Error("offline");}});
  b.accept();
  const point=b.begin().step("listen");
  await b.flush();
  point.audio(.7);
  await b.flush();
  assert.equal(b.batches().length,1);
  b.advance(31000);
  point.mark(1,"choice");
  await b.flush();
  assert.deepEqual(b.batches()[1].events.map(r=>r.event),["step_completed"]);
  b.advance(1800001);
  point.finish();
  await b.flush();
  assert.equal(b.batches().length,2);
});

test("only scoped milestones are batched, with fresh IDs and no URL, text, credentials or persistent history",async()=>{
  const b=browser();
  b.accept();
  const lesson=b.begin("daily",true),p=lesson.step("listen");
  assert.equal(lesson.step("listen"),p);
  for(let i=0;i<5;i++)p.audio(.65);
  p.error("audio");p.error("audio");p.error("reported");
  p.record({kind:"listen",i:3,mark:2,unheard:true,issue:"sensitive answer"});
  p.mark(2,"choice");
  const voice=lesson.step("voice",2);
  voice.mic();
  voice.result("skipped");
  const talk=lesson.step("talk",3);
  talk.helpMenu();
  talk.help("words");talk.checked("words",false);talk.retry();talk.checked("words",true);
  talk.record({i:3,kind:"talk",mark:1,adult:true,answer:"private"});
  const use=lesson.step("use",4);
  use.record({kind:"use",i:3,mark:2,ai:true,reply:"private"});
  use.finish();use.finish();talk.error("recognition");
  b.begin().step("listen");
  await b.flush();
  const batches=b.batches(),rows=b.rows();
  assert.deepEqual(batches.map(item=>item.events.length),[20,3]);
  assert.ok(batches.every(item=>item.policy===config.policy));
  assert.ok(rows.every(schema.valid));
  assert.deepEqual(rows.map(r=>r.seq),[...Array.from({length:21},(_,i)=>i+1),1,2]);
  assert.equal(new Set(rows.map(r=>r.run)).size,2);
  assert.equal(rows[0].resumed,true);
  assert.deepEqual(rows.filter(r=>r.event==="step_completed").map(r=>[r.outcome,r.source]),[
    ["unheard","choice"],["skipped","none"],["guided","adult"],["independent","ai"]]);
  assert.equal(rows.filter(r=>r.event==="help_resolved").length,1);
  assert.equal(rows.filter(r=>r.event==="device_error").length,1);
  assert.equal(rows.filter(r=>r.event==="audio_played").length,3);
  assert.equal(rows.filter(r=>r.event==="lesson_completed").length,1);
  assert.doesNotMatch(JSON.stringify(batches),/private|sensitive|local-only-child|phc_|example\.org/);
  assert.deepEqual([...b.storage.keys()],[key]);
  for (const {url,options} of b.calls) {
    assert.ok(["/assets/analytics-config.json","/api/english-events"].includes(url));
    assert.equal(options.credentials,"omit");
    assert.equal(options.referrerPolicy,"no-referrer");
    assert.equal(options.mode,"same-origin");
    assert.equal(options.redirect,"error");
  }
});

test("count first, second, reopened and pre-consent 48-hour exercises separately, without linking runs",async()=>{
  const b=browser();
  const s=plan.empty();
  b.accept();
  const original=b.begin("quick").step("use",2);
  plan.record(s,3,"use",2,"",false,plan.day(),{now:b.now()});
  const due=s.checks[3].due;
  original.scheduled(due);
  original.record(s.log.at(-1));
  original.finish();
  await b.flush();
  b.advance(2*day);
  for (const [attempt,mark] of [[0,1],[1,2]]) {
    const when=s.checks[3].due,trial=plan.beginCheck(s,3,b.now());
    assert.equal(trial.round,attempt);
    const point=b.begin("transfer").step("transfer");
    point.transfer(when,trial);
    plan.record(s,3,"transfer",mark,"",false,plan.day(),{...trial,now:b.now()});
    point.record(s.log.at(-1));point.finish();
    await b.flush();
    b.advance(2*day);
  }
  for (const trial of [{round:0,reopened:true},{round:2,reopened:false}])
    b.begin("transfer").step("transfer").transfer(due,trial);
  b.advance(4*day);
  b.begin("transfer").step("transfer").transfer(due,{round:0});
  b.begin("transfer").step("transfer").transfer(due-day,{round:0});
  await b.flush();
  const rows=b.rows(),opened=rows.filter(r=>r.event==="transfer_started");
  assert.deepEqual(opened.map(r=>r.exposure),["first","second","practice","practice","first","prior"]);
  assert.equal(opened[0].cohort,rows.find(r=>r.event==="transfer_scheduled").cohort);
  assert.equal(opened[4].within_week,false);
  assert.equal(opened[5].cohort,0);
  assert.deepEqual(rows.filter(r=>r.event==="transfer_checked").map(r=>r.outcome),["guided","independent"]);
  assert.ok(rows.every(schema.valid));
  assert.ok(!JSON.stringify(rows).includes(String(due)));
});
