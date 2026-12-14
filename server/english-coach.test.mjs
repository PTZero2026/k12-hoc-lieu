import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";

const read = file => readFileSync(new URL("../english/"+file,import.meta.url),"utf8");
const context = vm.createContext({});
for (const [,file] of read("index.html").matchAll(/<script src="((?:guides\/|tutor-|curriculum|situations)[^"]*\.js)"/g))
  vm.runInContext(read(file),context,{filename:file});

const {coach,guides,checks,activity} = vm.runInContext("({coach:TutorCoach,guides:TutorGuides,checks:tutorChecks,activity})",context);
test("each immediate check is distinct from all lesson and delayed prompts",()=>{
  const prompts = new Set(), other = new Set();
  assert.equal(checks.length,10);
  for (const [g,rows] of checks.entries()) {
    assert.equal(rows.length,24);
    for (const i of rows.keys()) {
      const check = coach.check(g,i);
      const a = activity(g,i);
      const guide = guides.get(g,i);
      for (const [s] of guide.later) other.add(s);
      for (const key of ["talk","use","ask","verify"]) other.add(guides.turn(g,i,key).prompt);
      other.add(a.audio);
      assert.ok(check.prompt.trim() && check.why.trim());
      assert.equal(new Set(check.choices).size,2);
      assert.ok(check.choices.every(c=>c.trim()));
      if (g < 3) assert.equal(new Set(check.art).size,2);
      prompts.add(check.prompt);
      const parts = coach.chunks(a.audio);
      assert.equal(parts.join(" "),a.audio.trim().replace(/\s+/g," "));
      assert.ok(parts.every(p=>p.split(" ").length<=6));
      assert.equal(coach.contrast(a.model,g<3).filter(Boolean).length,5);
    }
  }
  assert.equal(prompts.size,240);
  assert.deepEqual([...prompts].filter(p=>other.has(p)),[]);
  assert.ok(coach.chunks("It costs 12.50 and starts at 8:45.").includes("starts at 8:45."));
});

test("a guided check never grants a solo mark, changes a lesson or moves a deadline",()=>{
  const s=plan.empty(), t=plan.empty();
  s.work={i:7,step:"listen",help:false,miss:0};
  plan.record(s,0,"use",2,"",false,100,{now:1000});
  const before=structuredClone(s);
  for (const d of [101,101,102]) plan.noteHelp(s,0,"ask","grammar",d);
  plan.noteHelp(s,2,"talk","fluency",103);
  assert.equal(plan.revisit(s,2000).days,2);
  assert.equal(plan.revisit(s,1000+48*3600000).i,2);
  plan.checked(s,0,"grammar",103);
  assert.equal(plan.revisit(s,2000).i,2);
  assert.deepEqual({...s,memory:undefined},{...before,memory:undefined});
  assert.deepEqual(plan.memories(t),[]);
  plan.record(s,0,"talk",2,"",false,104);
  assert.equal(s.memory["0-grammar"].solo,undefined);
  plan.record(s,0,"ask",2,"",false,104,{aid:2});
  assert.equal(s.memory["0-grammar"].solo,undefined);
  plan.record(s,0,"ask",2,"",false,105);
  assert.equal(s.memory["0-grammar"].solo,105);
  plan.noteHelp(s,0,"ask","grammar",106);
  assert.equal(s.memory["0-grammar"].solo,undefined);
  assert.equal(s.memory["0-grammar"].days,3);
  assert.equal(s.memory["0-grammar"].checked,undefined);
});

test("legacy activity is read without mutation, device errors and seen tasks are excluded",()=>{
  const s=plan.empty();
  s.log=[{kind:"transfer",i:1,mark:0,day:80,issue:"reason",repeat:true},
    {kind:"talk",i:0,mark:0,day:81,issue:"meaning"}];
  plan.device(s,0,"talk",82);
  assert.equal(plan.memories(s).length,1);
  assert.equal(s.memory,undefined);
  plan.noteHelp(s,5,"voice","hearing",82);
  for (let i=0;i<2001;i++) plan.device(s,4,"listen",83);
  assert.equal(s.log.length,2000);
  assert.deepEqual(plan.memories(s).map(m=>m.issue),["hearing","meaning"]);
  assert.equal(plan.revisit(s).i,5);
});
