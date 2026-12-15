// Optional loopback relay. No database, request logging, cookies or third-party
// script on the learner's device. Only the operator configures the destination.
import {createServer} from "node:http";
import {createHash} from "node:crypto";
import {parseEnv} from "node:util";
import {readFile} from "node:fs/promises";
import {pathToFileURL} from "node:url";
import schema from "../assets/analytics-events.js";

const limit=12*1024;
const regions=new Map([["https://eu.i.posthog.com","EU"],["https://us.i.posthog.com","US"]]);

export function configure(settings) {
  const off={public:{enabled:false}};
  if (settings?.enabled===false) return off;
  if (settings?.enabled!==true) throw Error("Thiếu lựa chọn enabled.");
  const {host,projectToken,siteOrigin,retentionDays,consentVersion,release}=settings;
  // Accept a fixed HTTPS ingestion origin or reverse proxy prefix chosen by
  // the operator. Nothing in a browser request can change this destination.
  const base=typeof host==="string" && URL.canParse(host) && new URL(host);
  if (!base || base.protocol!=="https:" || base.username || base.password ||
      base.search || base.hash || !/^\/[a-zA-Z0-9._~/-]*$/.test(base.pathname))
    throw Error("posthog_endpoint cần là địa chỉ HTTPS nhận sự kiện.");
  const endpoint=base.origin+base.pathname.replace(/\/+$/,"").replace(/\/batch$/,"");
  const region=regions.get(endpoint) || "CUSTOM";
  if (typeof projectToken!=="string" || !/^phc_[A-Za-z0-9_-]{6,180}$/.test(projectToken))
    throw Error("posthog_key cần là Project token phc_ của PostHog.");
  if (typeof siteOrigin!=="string" || !URL.canParse(siteOrigin) ||
      new URL(siteOrigin).origin!==siteOrigin || !/^https:\/\//.test(siteOrigin))
    throw Error("posthog_site_origin cần là origin HTTPS của trang học.");
  if ((retentionDays!==null && (!Number.isInteger(retentionDays) || retentionDays<1 || retentionDays>3650)) ||
      !Number.isInteger(consentVersion) || consentVersion<1 || consentVersion>99999)
    throw Error("Kiểm tra thời hạn lưu và phiên bản đồng ý.");
  if (typeof release!=="string" || !/^[a-zA-Z0-9._-]{1,40}$/.test(release))
    throw Error("Kiểm tra mã phiên bản bài học.");
  // Re-ask on project or destination changes without disclosing either one.
  const destination=createHash("sha256").update(JSON.stringify([endpoint,projectToken])).digest("hex").slice(0,16);
  const policy=[consentVersion,region,retentionDays ?? 0,destination].join(".");
  return {host:endpoint,projectToken,siteOrigin,release,public:{enabled:true,region,retentionDays,policy}};
}

export function buildConfig(source) {
  const env=parseEnv(source);
  const host=env.posthog_endpoint?.trim(),projectToken=env.posthog_key?.trim();
  const enabled=env.posthog_enabled?.trim().toLowerCase();
  if (enabled==="false" || (!enabled && !host && !projectToken)) return configure({enabled:false});
  if (enabled && enabled!=="true") throw Error("posthog_enabled cần là true hoặc false.");
  return configure({
    enabled:true,host,projectToken,
    siteOrigin:env.posthog_site_origin?.trim() || "https://k12.vnest.vn",
    retentionDays:env.posthog_retention_days ? Number(env.posthog_retention_days) : null,
    consentVersion:Number(env.posthog_consent_version || 1),
    release:env.posthog_release?.trim() || "english-1",
  });
}

export async function loadConfig(file=new URL("../.env",import.meta.url)) {
  try {
    return buildConfig(await readFile(file,"utf8"));
  } catch (e) {
    if (e.code==="ENOENT") return configure({enabled:false});
    throw e;
  }
}

function batch(data,config) {
  if (!data || typeof data!=="object" || Object.keys(data).length!==2 ||
      data.policy!==config.public.policy || !Array.isArray(data.events) ||
      !data.events.length || data.events.length>schema.maxBatch || !data.events.every(schema.valid)) return;
  return {
    api_key:config.projectToken,
    batch:data.events.map(({event,run,...fields})=>({
      event,
      properties:{
        ...fields,distinct_id:run,subject:"english",schema_version:1,release:config.release,
        ...(fields.flow==="mission" ? {mission:Math.ceil(fields.lesson/4)} : {}),
        $process_person_profile:false,$geoip_disable:true,
      },
    })),
  };
}

export function relay(config,send=fetch) {
  return createServer({requestTimeout:10000,headersTimeout:8000},async (req,res)=>{
    const end=(status,body="")=>{
      res.writeHead(status,{"Cache-Control":"no-store","Content-Type":"application/json"});
      res.end(body);
    };
    if (req.url==="/assets/analytics-config.json" && req.method==="GET")
      return end(200,JSON.stringify(config.public));
    if (!config.public.enabled || req.url!=="/api/english-events") return end(404);
    if (req.method!=="POST") return end(405);
    if (req.headers.origin!==config.siteOrigin || req.headers["sec-gpc"]==="1" || req.headers.dnt==="1") return end(403);
    if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase()!=="application/json") return end(415);
    if (Number(req.headers["content-length"])>limit) return end(413);
    let payload;
    try {
      const chunks=[];
      let size=0;
      for await (const chunk of req) {
        if ((size+=chunk.length)>limit) return end(413);
        chunks.push(chunk);
      }
      payload=batch(JSON.parse(Buffer.concat(chunks).toString("utf8")),config);
    } catch { return end(400); }
    if (!payload) return end(400);
    try {
      const response=await send(config.host+"/batch/",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload),signal:AbortSignal.timeout(4000),redirect:"error",
      });
      await response.body?.cancel();
      end(response.ok ? 204 : 502);
    } catch { end(502); }
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  try {
    const args=process.argv.slice(2);
    if (args.length && (args.length!==1 || args[0]!=="--check")) throw Error("Cách dùng: node server/posthog.mjs [--check]");
    const config=await loadConfig();
    if (!config.public.enabled) console.log("Chưa bật đo lường Tiếng Anh.");
    else if (args.length) console.log("Cấu hình PostHog hợp lệ · "+config.public.region+" · chưa kết nối hoặc gửi sự kiện.");
    else relay(config).listen(8787,"127.0.0.1",()=>console.log("K12 English · 127.0.0.1:8787 · "+config.public.region));
  } catch (e) { console.error(e.message);process.exitCode=1; }
}
