import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";

const code = readFileSync(new URL("../english/tutor-map.js",import.meta.url),"utf8");
const map = vm.runInNewContext(code+"\nTutorMap",{TutorPlan:plan});
const now = new Date(2026,11,14,10).getTime(), day = plan.day(new Date(now));
const entry = (kind,i,mark=2,more={})=>({kind,i,mark,day,issue:"",ai:false,...more});
const model = (s,g=5)=>map.model(g,s,8,now);

test("the five skill rows use different lessons, label sources and suggest targeted practice",()=>{
  const s=plan.empty();
  s.log=[
    entry("listen",0,2),entry("listen",1,0,{issue:"meaning"}),entry("listen",0,1),
    entry("recall",5),entry("recall",6),entry("talk",9,2,{adult:true}),
    entry("dialogue",9,2,{local:true}),entry("extra",11,1,{ai:true}),
    entry("ask",16),entry("question",20,2,{adult:true}),
    entry("transfer",21,2,{variant:0}),entry("mission",3,1,{part:4}),
    entry("voice",4),entry("verify",22),entry("mission",7,2,{part:3}),entry("use",9)
  ];
  const prev=structuredClone(s);
  const {rows,priority}=model(s);
  assert.deepEqual(Array.from(rows,r=>r.key),["listen","words","talk","ask","transfer"]);
  assert.deepEqual(Array.from(rows,r=>r.status),["Cần hỗ trợ","Tự làm","Cần gợi ý","Tự làm","Cần gợi ý"]);
  assert.deepEqual(Array.from(rows,r=>Array.from(r.evidence,e=>e.source)),
    [["listen","listen"],["self","self"],["ai","local"],["adult","self"],["self","self"]]);
  assert.deepEqual([...priority.counts],[1,1,0]);
  assert.equal(priority.action.i,0);
  assert.equal(rows[2].action.i,11);
  assert.equal(rows[4].action.id,0);
  assert.deepEqual(s,prev);
  for (let g=0;g<10;g++) {
    const empty=model(plan.empty(),g);
    assert.ok(empty.rows.every(r=>r.status==="Chưa đủ dữ liệu" && r.advice && r.action.title));
    assert.ok(empty.rows.every(r=>r.action.i===8));
  }
});

test("28 local dates, five recent distinct lessons, no future, device or repeat evidence",()=>{
  const s=plan.empty();
  s.log=[
    entry("listen",0,2,{day:day-28}),entry("listen",1,0,{day:day-27}),entry("listen",1,2),
    entry("listen",2,0,{day:day+1}),entry("device",3,null),entry("listen",4,1,{unheard:true}),
    entry("transfer",0,2,{repeat:true}),entry("mission",3,2,{part:4,seen:true}),
    entry("transfer",2,1,{day:day-27}),...Array.from({length:7},(_,i)=>entry("ask",i)),
  ];
  const {rows}=model(s);
  assert.deepEqual(Array.from(rows,r=>r.evidence.length),[1,0,0,5,1]);
  assert.equal(rows[0].status,"Chưa đủ dữ liệu");
  assert.equal(rows[0].evidence[0].mark,2);
  assert.deepEqual(Array.from(rows[3].evidence,e=>e.i),[6,5,4,3,2]);
  assert.equal(rows[4].evidence[0].day,day-27);
});

test("never open or expose a future or previously seen prompt as new through a map",()=>{
  const s=plan.empty();
  s.checks={3:{due:now+1,round:0},4:{due:now-5,round:0,opened:true},8:{due:now-3,round:2}};
  s.missions={3:{marks:[1,2]},4:{marks:[],done:{marks:[2,1,1,2,2],day}}};
  const next=()=>model(s).rows[4].action;
  assert.equal(next().id,3);
  s.checks[3].due=now;
  assert.equal(next().due,true);
  assert.equal(next().i,3);
  assert.equal(s.checks[3].opened,undefined);
  assert.equal(JSON.stringify(model(s)).includes("prompt"),false);
});

test("unplayed audio and repeated mission steps do not change support, memory or weekly evidence",()=>{
  const s=plan.empty();
  plan.record(s,3,"mission",0,"grammar",false,day-1,{part:4});
  plan.record(s,3,"mission",2,"",false,day,{part:4,seen:true});
  plan.record(s,7,"mission",0,"words",false,day,{part:4,seen:true});
  for(const i of [2,3]) plan.record(s,i,"listen",0,"meaning",false,day,{unheard:true});
  const r=plan.report(s,day);
  assert.equal(s.log.at(-1).unheard,true);
  assert.deepEqual([r.unheard,r.seen,r.devices],[2,2,0]);
  assert.equal(r.stats.find(x=>x.kind==="listen").total,0);
  assert.equal(r.stats.find(x=>x.kind==="mission").total,1);
  assert.equal(r.focus,"grammar");
  assert.equal(plan.support(s,"listen").observed,false);
  assert.equal(plan.support(s,"mission").observed,false);
  assert.equal(plan.level(s),1);
  assert.equal(plan.memories(s).length,1);
  assert.equal(plan.memories(s)[0].solo,undefined);
  assert.equal(model(s).rows[0].evidence.length,0);
});

test("after recalling a single card, suggest a different lesson for more evidence",()=>{
  const s=plan.empty();
  s.log=[entry("recall",0)];
  s.cards={0:{stage:0,due:day}};
  assert.equal(model(s).rows[1].action.i,1);
  s.cards[7]={stage:0,due:day-1};
  assert.equal(model(s).rows[1].action.i,7);
});
