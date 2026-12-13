import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";
import english from "../english/curriculum.js";

const read = file => readFileSync(new URL("../" + file, import.meta.url),"utf8");
const context = vm.createContext({});
for (const file of ["english/curriculum.js","english/situations.js","english/tutor-topics.js"])
  vm.runInContext(read(file), context, {filename:file});
const {activity, lessons} = english;

test("each grade 4–7 lesson has a second conversation task, a Vietnamese instruction and a new model", () => {
  let count=0;
  for (const [g,grade] of lessons.entries()) {
    assert.equal(plan.enabled(g), g >= 4 && g <= 7);
    if (!plan.enabled(g)) continue;
    for (const i of grade.keys()) {
      const first = context.tutorTurn(g,i,false), next = context.tutorTurn(g,i,true);
      for (const t of [first,next]) {
        for (const key of ["prompt","task","situation","example"]) assert.ok(t[key]?.trim(),g+"-"+i+key);
        assert.match(t.task,/[^\x00-\x7F]/);
      }
      assert.equal(first.example,activity(g,i).model);
      assert.notEqual(first.prompt,next.prompt);
      assert.notEqual(first.example,next.example);
      count++;
    }
  }
  assert.equal(count,96);
});

test("initial questions adapt separately for listening and words and later independent work reduces support", () => {
  for (let g=4;g<=7;g++) for (let n=0;n<5;n++) {
    for (const score of [0,1,2]) {
      const diagnostic=plan.diagnostic(g,Array(n).fill(score));
      assert.ok(activity(diagnostic.grade,diagnostic.i).audio);
      assert.equal(diagnostic.grade,n === 2 || n === 3 ? g+(score===2?1:-1) : g);
    }
  }
  const s=plan.empty();
  assert.equal(plan.level(s),1);
  s.base=[0,0,1,0,0];
  assert.equal(plan.level(s),0);
  for(let i=0;i<6;i++) plan.record(s,i,"talk",2);
  assert.equal(plan.level(s),1);
  s.base=[2,2,2,2,2];
  assert.equal(plan.level(s),2);
  for(let i=0;i<6;i++) plan.record(s,i,"listen",0);
  assert.equal(plan.level(s),0);
});

test("review is due after 1, 3, 7, 14 calendar days and early repeats never skip an interval", () => {
  const s=plan.empty();
  const today=plan.day(new Date(2026,11,31,23,59));
  assert.equal(today+1,plan.day(new Date(2027,0,1,0,5)));
  plan.addCard(s,4,today);
  plan.record(s,4,"recall",2,"",false,today);
  assert.deepEqual(plan.due(s,today),[]);
  for (const [day,next] of [[1,4],[4,11],[11,25],[25,39]]) {
    assert.deepEqual(plan.due(s,today+day),[4]);
    plan.record(s,4,"recall",2,"",false,today+day);
    assert.equal(s.cards[4].due,today+next);
    plan.addCard(s,4,today);
    assert.equal(s.cards[4].due,today+next);
  }
  plan.record(s,4,"recall",0,"words",false,today+28);
  assert.deepEqual(s.cards[4],{stage:0,due:today+29});
});

test("recommendations keep drafts, prioritize weak topics on a later day and cycle through all lessons", () => {
  const s=plan.empty(), profile={cursor:[5,2], history:{"5-6":[{rating:"again"}]}, drafts:{"5-2":{answers:[1]}}};
  const before=structuredClone(profile);
  const next=day=>plan.recommend(profile,5,s,24,day).i;
  assert.equal(next(10),6);
  plan.record(s,6,"use",1,"meaning",true,10);
  assert.equal(next(10),2);
  assert.equal(next(11),6);
  s.work={i:4,step:"phrase",help:false,miss:0};
  assert.equal(next(11),4);
  delete s.work;
  for(let i=0;i<24;i++)plan.record(s,i,"use",2,"",false,11+i);
  assert.equal(next(40),0);
  assert.deepEqual(profile,before);
});

test("a week compares equal windows, separates AI from self-assessment and counts help only with evidence",()=>{
  const s=plan.empty();
  for(const d of [86,87,93,94,95,100,101])plan.record(s,0,"use",d===94?2:1,d===94?"":"grammar",d===95,d);
  const report=plan.report(s,100);
  const row=report.stats.find(r=>r.kind==="use");
  assert.deepEqual([row.total,row.solo,row.previous.total,report.days,report.ai],[3,1,2,3,1]);
  assert.equal(report.focus,"grammar");
  assert.equal(report.needs.grammar,2);
  assert.equal(plan.report(plan.empty()).focus,undefined);
});

test("speaking practice compares recognized words in order without scoring pronunciation",()=>{
  assert.deepEqual(plan.wordCheck("I’m here, Dad!","i'm here dad"),[]);
  assert.deepEqual(plan.wordCheck("It is very very cold.","it is very cold"),["very"]);
  assert.deepEqual(plan.wordCheck("blue and white","white and blue").length,2);
});

test("tutor feedback sends just this turn and validates the structured reply",async()=>{
  const window={}, sent=[];
  let output={verdict:"partial",reply:"When does it start?",feedback:"Em đã nói đúng địa điểm.",nextStep:"Thêm giờ bắt đầu.",focus:"meaning"};
  vm.runInNewContext(read("assets/assessment.js"),{
    window,location:{protocol:"https:"},setTimeout,clearTimeout,AbortController,
    fetch:async(url,opts)=>{
      if(url==="/assets/assessment-config.json")return Response.json({endpoint:"/api/assess",token:"test",model:"test"});
      sent.push(JSON.parse(opts.body));
      return Response.json({status:"completed",output_text:JSON.stringify(output)});
    },
  });
  const ask=(answer,extend=false)=>window.K12Assessment.tutorFeedback({...context.tutorTurn(4,2,false),grade:4,extend,
    name:"Private",recording:"Private",history:"Private",studentAnswer:answer,support:"Luyện vừa sức",retry:false},new AbortController());
  const res=await ask("In the hall.");
  assert.equal(res.focus,"meaning");
  assert.equal(sent[0].store,false);
  assert.doesNotMatch(sent[0].input[0].content,/Private/);
  assert.equal(JSON.parse(sent[0].input[0].content).studentAnswer,"In the hall.");
  await assert.rejects(ask("a".repeat(601)));
  assert.equal(sent.length,1);
  for(const bad of [{reply:""},{verdict:"complete"},{focus:"pronunciation"},{reply:"visit https://example.org"},{nextStep:" "}]){
    const original=output;
    output={...output,...bad};await assert.rejects(ask("yes"));output=original;
  }
  output.verdict="meets";
  output.followUp={prompt:"Can Mia come at three?",task:"Nói giờ Mia có thể đến.",example:"She can come at three."};
  assert.equal((await ask("Yes.")).followUp,undefined);
  assert.equal((await ask("Yes.",true)).followUp.prompt,output.followUp.prompt);
  output.followUp.prompt="What is your phone number?";
  assert.equal((await ask("Yes.",true)).followUp,undefined);
});
