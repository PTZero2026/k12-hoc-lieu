import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";

const read = file => readFileSync(new URL("../english/"+file,import.meta.url),"utf8");
const context = vm.createContext({});
for (const [,file] of read("index.html").matchAll(/<script src="((?:guides\/|dialogues\/|tutor-|curriculum|situations)[^"]*\.js)"/g))
  vm.runInContext(read(file),context,{filename:file});

const {d,guides} = vm.runInContext("({d:TutorDialogue,guides:TutorGuides})",context);
test("240 distinct stories have 480 complete routes, separate from delayed tasks",()=>{
  const openings=new Set(), reserved=new Set(), seen=new Set();
  let turns=0;
  for(let g=0;g<10;g++) for(let i=0;i<24;i++){
    const first=d.turn(g,i,0);
    for(const [prompt] of guides.get(g,i).later) reserved.add(prompt);
    openings.add(first.prompt);
    seen.add(first.prompt);
    assert.equal(d.count(g,i),g<3 ? 5 : g<6 ? 6 : 7);
    if (g<3) assert.ok(first.art.every(Boolean));
    assert.equal(d.route(first,first.choices.join(" and ")),-1);
    for(const b of [0,1]) {
      turns++;
      assert.ok(first.prompt.toLowerCase().includes(first.choices[b].toLowerCase()));
      assert.equal(d.route(first,"I would like "+first.choices[b]+" please"),b);
      assert.equal(d.route(first,"I don't want "+first.choices[b]),-1);
      let changed=false, questions=0;
      for(let j=1;j<d.count(g,i);j++) {
        const t=d.turn(g,i,j,b);
        seen.add(t.prompt);
        if (t.prompt!==d.turn(g,i,j,1-b).prompt) changed=true;
        if (t.kind==="question") questions++;
        assert.doesNotMatch(JSON.stringify(Object.values(t)),/[{}|]/);
        assert.ok(t.task && t.prompt && t.example && t.situation.includes(first.choices[b]));
        assert.ok(d.matches(t,t.example));
        turns++;
      }
      assert.ok(changed);
      if(g>=2) assert.ok(questions>0,g+" "+i+" "+b);
    }
  }
  assert.equal(openings.size,240);
  assert.equal(turns,2928);
  assert.deepEqual([...seen].filter(p=>reserved.has(p)),[]);
});

test("local voice matching handles times, common transcripts and ambiguous choices conservatively",()=>{
  assert.ok(d.matches(d.turn(6,19,3,0),"8:45"));
  assert.ok(d.matches({example:"It’s four thirty."},"It is 4:30."));
  assert.ok(d.matches({example:"Three tickets, please!"},"3 tickets please"));
  assert.ok(!d.matches({example:"Three tickets, please!"},"thirteen tickets please"));
  assert.ok(!d.matches({example:"You should go."},"You shouldn't go."));
  assert.ok(!d.matches({example:"Stop."},"Do not stop."));
  assert.ok(!d.matches({example:"No."},""));
  assert.equal(d.route(d.turn(7,1,0),"I want the cafe."),1);
  assert.equal(d.route(d.turn(6,19,0),"I can't walk."),-1);
  assert.equal(d.route(d.turn(6,19,0),"I like buses."),-1);
});

test("short answers and single-word questions use a partial cue that fits the line",()=>{
  for (const [i,index,initial] of [[0,3,"W"],[0,4,"P"],[0,2,"B"],[2,3,"W"]]) {
    const t=d.turn(0,i,index,0);
    const h=guides.hints(0,i,t.kind,t);
    assert.equal(h.start,initial+"…"+(t.kind==="question" ? "?" : ""));
    assert.ok(h.spoken.includes(initial));
    assert.ok(!h.start.includes(t.example));
  }
});

test("resuming keeps only the route, marks and coaching, and separates answer sources",()=>{
  const state=plan.empty();
  state.work={i:3,step:"listen",miss:0,help:false};
  state.checks={2:{due:123456789,round:0}};
  const before=structuredClone(state);
  d.choose(state,0,1);
  d.assist(state,0,2,"words");
  const started=structuredClone(state.dialogues[0]);
  assert.deepEqual(Object.keys(started).sort(),["aid","branch","issue","marks"]);
  d.finish(state,0,0,started,2,"adult");
  d.finish(state,0,0,{},2,"local");
  d.finish(state,0,0,{},0,"self");
  const result=d.finish(state,0,0,{},2,"ai");
  assert.deepEqual([...result.marks],[1,2,0,2]);
  assert.equal(state.dialogues[0],undefined);
  assert.deepEqual(state.work,before.work);
  assert.deepEqual(state.checks,before.checks);
  assert.deepEqual(state.cards,{});
  assert.deepEqual(plan.report(state).sources,{adult:1,self:1,ai:1,local:1});
  assert.equal(state.log[2].kind,"question");
  assert.equal(state.log[0].issue,"words");
  assert.ok(!JSON.stringify(state).includes("Dad"));
});
