import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";

const read = file => readFileSync(new URL("../english/"+file,import.meta.url),"utf8");
const context = vm.createContext({});
for (const [,file] of read("index.html").matchAll(/<script src="((?:guides\/|missions|tutor-|curriculum|situations)[^"]*\.js)"/g))
  vm.runInContext(read(file),context,{filename:file});

const {m,guides}=vm.runInContext("({m:TutorMissions,guides:TutorGuides})",context);
test("ten grades have six missions with four lesson links and a distinct final change",()=>{
  const titles=new Set(), finales=new Set(), prompts=new Set(), reserved=new Set();
  let count=0;
  for(let g=0;g<=9;g++) {
    const s=plan.empty(), list=m.list({},g,s);
    assert.equal(list.length,6);
    const lessons=[];
    for(const [id,item] of list.entries()) {
      assert.ok(item.title && item.goal && item.home);
      assert.equal(item.ready,false);
      titles.add(item.title);
      assert.equal(m.count(g,id),5);
      for(let n=0;n<5;n++){
        const t=m.turn(g,id,n);
        if (n<4) {
          lessons.push(t.lesson);
          assert.equal(m.group(t.lesson),id);
          for (const [prompt] of guides.get(g,t.lesson).later) reserved.add(prompt);
          assert.ok(!t.situation.includes(item.steps[4][0]));
        } else finales.add(t.prompt);
        assert.ok(t.prompt && t.task && t.example);
        assert.match(t.task,/[^\x00-\x7f]/);
        prompts.add(t.prompt);
        count++;
      }
    }
    assert.deepEqual(lessons,Array.from({length:24},(_,i)=>i));
  }
  assert.deepEqual([...prompts].filter(p=>reserved.has(p)),[]);
  assert.deepEqual([count,titles.size,finales.size],[300,60,60]);
});

test("mission recommendations follow four different lessons, but a draft comes first",()=>{
  const s=plan.empty(), p={history:{"4-0":[{}],"5-2":[{}]}};
  const next=()=>m.recommend(m.list(p,4,s));
  for(const i of [0,1,1,3])plan.record(s,i,"use",2);
  assert.equal(next(),undefined);
  plan.record(s,2,"verify",2);
  assert.equal(next().id,0);
  const dates=structuredClone(s.checks);
  m.assist(s,5,2,"words");
  assert.equal(next().id,5);
  const trial=()=>({...s.missions[5]});
  m.finish(s,4,5,trial(),2,"self");
  assert.equal(next().progress,1);
  for(let j=1;j<5;j++) m.finish(s,4,5,trial(),j===1?0:2,"adult");
  assert.deepEqual([...s.missions[5].done.marks],[1,0,2,2,2]);
  assert.equal(next().id,0);
  assert.deepEqual(s.checks,dates);
  assert.ok(!s.log.at(-1).seen);
  m.finish(s,4,5,trial(),2,"local");
  assert.equal(s.log.at(-1).seen,true);
  assert.equal(s.log.at(-1).local,true);
  assert.equal(m.list({},5,plan.empty()).some(x=>x.ongoing||x.done),false);
});

test("mission summaries record help before the sample and keep the last result during a replay",()=>{
  const s=plan.empty();
  m.assist(s,4,1,"reason");
  const before={...s.missions[4]};
  m.assist(s,4,3);
  m.finish(s,7,4,before,2,"ai");
  assert.equal(s.log[0].aid,1);
  assert.equal(s.log[0].mark,1);
  assert.equal(s.log[0].ai,true);
  for(let j=1;j<5;j++)m.finish(s,7,4,{seen:j===4},2,"self");
  assert.equal(s.log.at(-1).seen,true);
  const done=structuredClone(s.missions[4].done);
  m.finish(s,7,4,{},0,"adult");
  assert.deepEqual(structuredClone(s.missions[4].done),done);
  assert.deepEqual(s.cards,{});
  assert.equal(s.checks,undefined);
});
