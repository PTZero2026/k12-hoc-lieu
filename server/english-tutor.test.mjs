import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import plan from "../english/tutor-plan.js";
import english from "../english/curriculum.js";

const read = file => readFileSync(new URL("../" + file, import.meta.url),"utf8");
const grades = Array.from({length:10},(_,g)=>g);
const added = [0,1,2,3,8,9];
const invalidGrades = [-1,10,12,1.5,"4",null,undefined,NaN];
const context = vm.createContext({});
for (const file of ["english/curriculum.js","english/situations.js","english/tutor-topics.js",
    "english/tutor-guides.js",...grades.map(g => "english/guides/grade-"+g+".js")])
  vm.runInContext(read(file), context, {filename:file});
const {activity, lessons} = english;

test("English Studio loads all tutor grades in the curriculum and excludes unsupported values", () => {
  const html = read("english/index.html");
  const scripts = [...html.matchAll(/<script src="guides\/grade-(\d+)\.js"><\/script>/g)];
  assert.deepEqual(scripts.map(match=>Number(match[1])),grades);
  assert.deepEqual([...lessons.keys()],grades);
  for (const g of invalidGrades) assert.equal(plan.enabled(g),false);
});

test("all lessons have a second conversation task, a Vietnamese instruction and a new model", () => {
  const variations = new Set(), openings = new Set();
  let count=0;
  for (const [g,grade] of lessons.entries()) {
    assert.equal(plan.enabled(g),true);
    for (const i of grade.keys()) {
      const first = context.tutorTurn(g,i,false), next = context.tutorTurn(g,i,true);
      for (const t of [first,next]) {
        for (const key of ["prompt","task","situation","example"]) assert.ok(t[key]?.trim(),g+"-"+i+key);
        assert.match(t.task,/[^\x00-\x7F]/);
      }
      const a = activity(g,i);
      assert.equal(first.situation,a.audio);
      assert.equal(first.example,a.model);
      if (a.englishPrompt) assert.equal(first.prompt,a.speak);
      if (added.includes(g)) {
        assert.equal(next.situation,next.prompt);
        assert.notEqual(next.situation,a.audio);
        openings.add(first.prompt);
        variations.add(next.prompt);
      }
      assert.notEqual(first.prompt,next.prompt);
      assert.notEqual(first.example,next.example);
      count++;
    }
  }
  assert.equal(count,240);
  assert.equal(variations.size,144);
  assert.deepEqual([...variations].filter(x=>openings.has(x)),[]);
});

test("initial questions adapt separately for listening and words and later independent work reduces support", () => {
  for (const g of grades) for (let n=0;n<5;n++) {
    for (const score of [0,1,2]) {
      const diagnostic=plan.diagnostic(g,Array(n).fill(score));
      assert.ok(activity(diagnostic.grade,diagnostic.i).audio);
      const target = n === 2 || n === 3 ? g+(score===2?1:-1) : g;
      assert.equal(diagnostic.grade,Math.max(0,Math.min(g<3 ? 2 : 9,target)));
      assert.equal(diagnostic.kind,["listen","words","listen","words","talk"][n]);
      if (g < 3 && diagnostic.kind === "listen")
        assert.ok(activity(diagnostic.grade,diagnostic.i).options.every(o=>o.art));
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
  const ask=(answer,extend=false,turn={...context.tutorTurn(4,2,false),grade:4})=>window.K12Assessment.tutorFeedback({...turn,extend,
    name:"Private",recording:"Private",history:"Private",studentAnswer:answer,support:"Luyện vừa sức",retry:false},new AbortController());
  const res=await ask("In the hall.");
  assert.equal(res.focus,"meaning");
  assert.equal(sent[0].store,false);
  assert.doesNotMatch(sent[0].input[0].content,/Private/);
  assert.equal(JSON.parse(sent[0].input[0].content).studentAnswer,"In the hall.");
  await assert.rejects(ask("a".repeat(601)));
  for (const grade of invalidGrades) await assert.rejects(ask("Yes.",false,{grade}));
  assert.equal(sent.length,1);
  const guides = vm.runInContext("TutorGuides",context);
  for (const grade of added) {
    const turn = guides.turn(grade,0,"ask");
    await ask(turn.example,false,{...turn,grade,kind:"ask"});
    const request = sent.at(-1), content = request.input[0].content;
    assert.equal(JSON.parse(content).grade,grade);
    assert.equal(JSON.parse(content).prompt,turn.prompt);
    assert.match(request.instructions,grade < 3 ? /một từ đúng ý/ : grade === 3 ? /kể chuyện/ : /dẫn chứng/);
    assert.match(request.instructions,/không tự điền/);
    assert.doesNotMatch(content,/Private/);
    assert.ok(!content.includes(guides.get(grade,0).verify[0]));
  }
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

test("all 240 tutor guides use the original audio, two probes and a real information gap", () => {
  const guides = vm.runInContext("TutorGuides",context);
  const original = new Set(), delayed = new Set(), roleScenes = new Set();
  const key = str => str.toLowerCase().replace(/[^a-z0-9]/g,"");
  for (const g of grades) {
    assert.equal(lessons[g].length,24);
    assert.equal(guides.get(g,24),undefined);
    for (const i of lessons[g].keys()) {
      const u = guides.get(g,i), label = "Grade "+g+" lesson "+(i+1);
      assert.ok(u.clip && activity(g,i).audio.includes(u.clip),label);
      assert.equal(u.probes.length,2);
      for (const {question,choices,why} of u.probes) {
        assert.ok(question.trim() && why.trim() && choices.every(x=>x.trim()),label);
        assert.equal(choices.length,2);
        assert.notEqual(choices[0],choices[1]);
      }
      const ask = guides.turn(g,i,"ask"), yes = guides.turn(g,i,"verify",0), no = guides.turn(g,i,"verify",1);
      assert.match(ask.example,/\?$/);
      assert.equal(ask.prompt,ask.situation);
      assert.ok(!JSON.stringify(ask).includes(u.verify[0]),label);
      assert.equal(yes.situation,ask.prompt);
      assert.equal(no.situation,ask.prompt);
      assert.equal(yes.prompt,u.verify[0]+" "+u.verify[1]);
      assert.equal(no.prompt,u.verify[0]+" "+u.verify[2]);
      assert.notEqual(yes.prompt,no.prompt);
      assert.match(yes.example,g < 3 ? /^Yes! .+/ : /^That’s right\. .+/);
      assert.match(no.example,g < 3 ? /^No\. .+/ : /^Not quite\. .+/);
      roleScenes.add(key(ask.prompt));
      assert.equal(u.later.length,2);
      for (const [kind,v] of [["talk",0],["use",0],["ask",0],["verify",0],["verify",1],["transfer",0],["transfer",1]]) {
        const turn = guides.turn(g,i,kind,v);
        const {cue,start} = guides.hints(g,i,kind,turn);
        assert.ok([turn.prompt,turn.situation,turn.task,turn.example,cue,start].every(x=>x?.trim()),label);
        assert.match(turn.task,/[^\x00-\x7f]/);
        assert.match(cue,/[^\x00-\x7f]/);
        assert.notEqual(cue,turn.task);
        assert.ok(!cue.includes(turn.example));
        if (g < 3 && /^\S+ please[.!]?$/i.test(kind === "verify" ? u.verify[4] : turn.example))
          assert.equal(start,"… please.",label);
        else assert.match(start,/ …$/);
        assert.ok(!start.includes(turn.example));
        if (kind === "transfer") {
          assert.equal(turn.prompt,u.later[v][0]);
          assert.equal(cue,u.later[v][3]);
          delayed.add(key(turn.prompt));
        } else {
          original.add(key(turn.prompt));
          original.add(key(turn.situation));
        }
      }
    }
  }
  assert.equal(roleScenes.size,240);
  assert.equal(delayed.size,480);
  assert.deepEqual([...delayed].filter(x=>original.has(x)),[]);
  assert.equal(guides.hints(6,19,"talk",guides.turn(6,19,"talk")).start,"At …");
});

test("all 72 early lessons offer picture clues and withhold one-word solutions until the model",()=>{
  const guides = vm.runInContext("TutorGuides",context);
  for (const g of [0,1,2]) for (const i of lessons[g].keys()) {
    const unit = guides.get(g,i);
    assert.ok(unit.probes[0].art);
    for (const {art,choices} of unit.probes) {
      if (!art) continue;
      assert.equal(art.length,choices.length);
      assert.equal(new Set(art).size,choices.length);
      assert.ok(art.every(s=>s.trim().length>0));
    }
    assert.ok(activity(g,i).options.every(o=>o.art));
    const first = guides.turn(g,i,"talk");
    if (!first.example.includes(" ")) {
      assert.ok(unit.opening);
      const {start} = guides.hints(g,i,"talk",first);
      assert.equal(start,unit.opening+" …");
      assert.ok(!start.toLowerCase().includes(first.example.toLowerCase().replace(/[^a-z]/g,"")));
    }
  }
});

test("advice for the same reasoning difficulty fits the age of the learner",()=>{
  for (const g of [0,1,2]) assert.match(plan.advice("reason",g),/động tác/);
  for (const g of [8,9]) assert.match(plan.advice("reason",g),/căn cứ/);
  assert.equal(plan.advice("reason",6),plan.advice("reason"));
});

test("skill support uses two different prompts, fades separately and ignores technical incidents",()=>{
  const s=plan.empty();
  s.base=[2,0,2,0,1];
  assert.equal(plan.support(s,"listen").level,2);
  assert.equal(plan.support(s,"recall").level,0);
  for(let i=0;i<2;i++)plan.record(s,4,"use",0,"reason");
  assert.equal(plan.support(s,"use").observed,false);
  plan.record(s,5,"use",2,"reason",false,100,{aid:1});
  plan.device(s,6,"use",100);
  assert.deepEqual(plan.support(s,"use"),{level:0,issue:"reason",observed:true});
  assert.equal(plan.support(s,"listen").level,2);
  assert.equal(plan.support(s,"ask").level,1);
  plan.record(s,6,"use",2);
  assert.equal(plan.support(s,"use").level,1);
  plan.record(s,7,"use",2);
  assert.deepEqual(plan.support(s,"use"),{level:2,issue:"",observed:true});
  assert.equal(plan.diagnostic(5,[null,1]).grade,5);
  const disabled={...plan.empty(),base:[null,1,null,1,2]};
  assert.equal(plan.support(disabled,"listen").level,1);
  assert.equal(plan.support(disabled,"talk").level,2);
});

const wait48=48*60*60*1000;
test("48-hour checks do not expose questions early, displace work or move due dates on extra practice",()=>{
  const now=new Date(2026,11,31,23,50).getTime(), due=now+wait48;
  const s=plan.empty(), work={i:3,step:"listen",help:false,miss:0};
  s.work={...work};
  plan.record(s,9,"ask",2,"",false,100,{now,variant:0});
  plan.record(s,9,"extra",2,"",false,100,{now});
  assert.deepEqual(plan.checks(s),{});
  plan.record(s,9,"verify",2,"",false,100,{now,variant:0});
  assert.deepEqual(s.cards,{});
  plan.record(s,2,"use",1,"words",true,100,{now:now+1});
  plan.record(s,9,"use",2,"",true,101,{now:due-60});
  plan.record(s,2,"verify",2,"",false,101,{now:due-10,variant:1});
  const cards=structuredClone(s.cards);
  assert.equal(s.checks[9].due,due);
  assert.deepEqual(plan.pending(s,due-1),[]);
  assert.equal(plan.beginCheck(s,9,due-1),null);
  assert.equal(plan.record(s,9,"transfer",2,"",false,102,{now:due-1}),false);
  assert.deepEqual(plan.pending(s,due),[9]);
  assert.deepEqual(plan.pending(s,due+1),[9,2]);
  const attempt=plan.beginCheck(s,9,due);
  assert.deepEqual(attempt,{round:0,variant:0,reopened:false});
  assert.equal(plan.record(s,9,"transfer",2,"",false,102,{...attempt,now:due,adult:true}),true);
  assert.equal(plan.record(s,9,"transfer",2,"",false,102,{...attempt,now:due}),false);
  assert.deepEqual(plan.pending(s,due+1),[2]);
  assert.deepEqual(s.checks[9],{round:1,due:0});
  assert.deepEqual(s.work,work);
  assert.deepEqual(s.cards,cards);
});

test("retries use the second scenario, rehearsed material and device faults stay out of first-time results",()=>{
  const s=plan.empty(), now=1740000000000;
  assert.equal(plan.record(s,1,"transfer",2,"",false,100,{now}),false);
  assert.deepEqual(s,plan.empty());
  plan.record(s,1,"use",2,"",false,100,{now});
  const retry=(round,mark,details)=>{
    const time=now+round*wait48;
    const a=plan.beginCheck(s,1,time);
    assert.equal(a.variant,(round-1)%2);
    assert.equal(plan.record(s,1,"transfer",mark,"reason",false,100+round*2,{...a,...details,now:time}),true);
  };
  retry(1,2,{aid:2,adult:true});
  assert.equal(s.log.at(-1).mark,1);
  assert.equal(s.checks[1].due,now+2*wait48);
  assert.equal(plan.record(s,1,"transfer",2,"",false,104,{round:0,now:now+2*wait48}),false);
  retry(2,0,{aid:1});
  assert.equal(plan.support(s,"transfer").issue,"reason");
  plan.device(s,1,"transfer",105);
  retry(3,2,{});
  assert.equal(s.log.at(-1).repeat,true);
  assert.equal(s.checks[1].due,0);
  assert.equal(plan.support(s,"transfer").level,0);
  const r=plan.report(s,106), row=r.stats.find(x=>x.kind==="transfer");
  assert.deepEqual([row.solo,row.total,r.repeated,r.devices,r.needs.reason],[0,2,1,1,2]);
  assert.deepEqual(r.checks,{self:1,adult:1,ai:0});
  assert.deepEqual(r.aids,[1,1,0]);
});

test("returning to a seen question is practice, with another unseen task when possible",()=>{
  const s=plan.empty(), now=1760000000000;
  plan.record(s,7,"use",2,"",true,95,{now});
  plan.beginCheck(s,7,now+wait48);
  plan.device(s,7,"transfer",97);
  const next=plan.beginCheck(s,7,now+wait48);
  assert.equal(next.reopened,true);
  plan.record(s,7,"transfer",2,"",false,97,{...next,now:now+wait48});
  assert.equal(s.log.at(-1).repeat,true);
  const fresh=plan.beginCheck(s,7,now+2*wait48);
  assert.deepEqual(fresh,{variant:1,round:1,reopened:false});
  plan.record(s,7,"transfer",2,"",true,99,{...fresh,now:now+2*wait48,adult:true});
  const r=plan.report(s,100);
  assert.deepEqual(r.checks,{self:0,adult:0,ai:1});
  assert.deepEqual(r.soloChecks,r.checks);
  assert.equal(r.repeated,1);
  assert.equal(r.days,3);
  assert.equal(plan.report({...plan.empty(),log:s.log.filter(e=>e.kind==="device")},100).days,0);
});

test("old daily logs become eligible conservatively without rewriting the learner profile",()=>{
  const s=plan.empty(), d=plan.day(new Date(2026,11,30));
  s.log.push({day:d,kind:"use",mark:1,issue:"meaning",i:8,ai:false});
  const original=structuredClone(s);
  const deadline=new Date(2026,11,31).getTime()+wait48;
  assert.deepEqual(plan.pending(s,deadline-1),[]);
  assert.deepEqual(plan.pending(s,deadline),[8]);
  assert.deepEqual(s,original);
  const attempt=plan.beginCheck(s,8,deadline);
  plan.record(s,8,"transfer",2,"",false,d+3,{...attempt,now:deadline});
  assert.deepEqual(plan.pending(s,deadline+wait48),[]);
});
