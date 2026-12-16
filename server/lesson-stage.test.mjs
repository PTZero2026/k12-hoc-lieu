import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";
import english from "../english/curriculum.js";

const read = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const context = vm.createContext({ window: { courses: {} } });
for (const file of ["assets/lesson-stage/course.js", "ai/curriculum.js", "ai/workshops.js",
  "ai/practice.js", "ai/stage-examples.js", ...Array.from({length:13}, (_,i) => "computer-science/data/grade-" + i + ".js")])
  vm.runInContext(read(file), context, {filename:file});
const { K12Course, aiCourse, aiWorkshops, aiPractice, aiStageExamples } =
  vm.runInContext("({ K12Course, aiCourse, aiWorkshops, aiPractice, aiStageExamples })", context);

function validate(lesson) {
  const {n, s, t} = lesson;
  assert.equal(s.length, 5, t);
  assert.equal(s.at(-1).g, "RECAP", t);
  assert.equal(new Set(s.map(step => step.s)).size, s.length, t);
  for (const node of Object.values(n)) assert.ok(node.l && node.text?.trim(), t);
  let on = [], edges = [];
  for (const step of s) {
    assert.ok(step.t && step.s && step.b, t);
    const previous = new Set(on);
    if (step.on) on = step.on;
    if (step.e) edges = step.e;
    assert.ok(on.filter(id => !previous.has(id)).length <= 2, t);
    assert.ok(on.every(id => n[id]), t);
    assert.deepEqual(new Set(edges.flatMap(([a,b])=>[a,b])), new Set(on), t);
    for (const [a,b] of step.f || []) assert.ok(edges.some(([x,y])=>x===a && y===b), t);
    if (step.ask) {
      assert.ok(on.includes(step.ask.node) && step.ask.why && step.ask.other, t);
      assert.notEqual(step.ask.other, n[step.ask.node].text, t);
    }
  }
}

function pair(subject, title, young, example, task, check, figures) {
  assert.ok(example, title);
  const [q,a,x,why,b,y,whyNext,foil] = example;
  assert.ok(example.every(text => typeof text === "string" && text.trim()), title);
  assert.equal(example.length, x === y ? 8 : 7, title);
  assert.notEqual(a, b, title);
  assert.notEqual(why, whyNext, title);
  const lesson = K12Course.compare(subject, title, young, example, task, check, figures);
  validate(lesson);
  const {s,n} = lesson;
  assert.equal(s[0].t, q);
  assert.equal(s[2].t, q);
  assert.equal(n[s[0].ask.node].text, x);
  assert.equal(n[s[2].ask.node].text, y);
  assert.equal(s[0].ask.other, foil || y);
  assert.equal(s[2].ask.other, foil || x);
  assert.ok(s[3].compare && n.check.cover, title);
}

test("English walkthroughs use the current listening check and reassemble all original phrases", () => {
  let singles = 0, lines = 0;
  for (const [g, lessons] of english.lessons.entries()) for (const [i, [title]] of lessons.entries()) {
    const activity = english.activity(g, i);
    const {n,s} = K12Course.english(title, g < 3, activity);
    validate({n,s,t:title});
    assert.ok(n.audio.text.includes(n.audio.mark), title);
    assert.equal(n.a.text, activity.clue[0]);
    assert.equal(n.b.text, activity.contrast[0]);
    assert.equal(n.x.text, activity.clue[1]);
    assert.equal(s[1].ask.other, activity.contrast[1]);
    assert.ok(n.line.cover && n.audio.cover);
    const parts = s[3].phrases;
    if (parts) {
      assert.equal(parts.map(([en])=>en).join(" "), n.line.text, title);
      assert.equal(new Set(parts.map(([,vi])=>vi)).size, parts.length, title);
    } else {
      assert.equal(activity.phrases.length, 1);
      singles++;
    }
    lines++;
    if (activity.englishPrompt) {
      const saved = english.activity(g,i,{answers:[2]});
      const legacy = K12Course.english(title,false,saved);
      assert.equal(legacy.n.a.text, english.activity(g,i-1).clue[0]);
      assert.equal(legacy.n.line.text, activity.model);
    }
  }
  assert.equal(lines, 240);
  assert.equal(singles, 56);
});

test("each CS lesson gets its own pair, separate from exam, recall and independent work", () => {
  for (const [g,c] of Object.values(context.window.courses).entries()) {
    const reserved = new Set([...Object.values(c.practicePairs).flat().map(r => r[0]),
      ...c.examPairs.flat().map(r => r[1]), ...c.activities.map(r => r[0].replace(/^[>#]/,""))]);
    assert.equal(c.stageExamples.length, 34);
    assert.equal(new Set(c.stageExamples.map(r=>r[0])).size, 34);
    for (const [i, example] of c.stageExamples.entries()) {
      const l = c.lessons[i];
      assert.ok(!reserved.has(example[0]), example[0]);
      pair("cs",l.title,g<=2,example,l.question,l.selfCheck || l.example,c.stageFigures?.[i+1]);
    }
    const final = c.lessons[34];
    const reflection = K12Course.reflect(final,g<=2);
    validate(reflection);
    assert.ok(reflection.s.every(st => !st.ask));
    for (const field of ["criterion","demo","support"]) assert.ok(!JSON.stringify(reflection).includes(final[field]));
  }
  assert.match(read("computer-science/app.js"), /n === 35 && r\.done\)\s+review\.append\(K12Stage/);
});

test("robot paths stay on the board and chart pairs distinguish missing readings from zero", () => {
  const grades = context.window.courses;
  const shift = {"↑":-3,"↓":3,"←":-1,"→":1};
  for (const [n,pair] of Object.entries(grades[0].stageFigures)) {
    pair.forEach(({start,target}, i) => {
      const arrows = grades[0].stageExamples[n-1][1+3*i].match(/[↑↓←→]/gu);
      assert.ok(arrows?.length);
      let cell = start;
      for (const arrow of arrows) {
        const next = cell + shift[arrow];
        assert.ok(next>=0 && next<9 && Math.abs(cell%3-next%3)<=1, n);
        cell = next;
      }
      if (target !== undefined) assert.ok(Number.isInteger(target) && target >= 0 && target < 9);
    });
  }
  const [a,b] = grades[5].stageFigures[20];
  assert.equal(a.temperatures[1], null);
  assert.equal(b.temperatures[1], 0);
  assert.equal(a.hour+1,9);
  assert.equal(b.hour,a.hour);
  const [complete,incomplete] = grades[5].stageFigures[32];
  assert.deepEqual(complete.temperatures,incomplete.temperatures);
  assert.equal(complete.omitted,undefined);
  assert.equal(incomplete.temperatures[incomplete.omitted],0);
});

test("AI walkthroughs cover all classroom activities, projects and workshops without reusing the graded question", () => {
  const entries = new Map();
  aiCourse.forEach((c,g) => [...c.lessons, c.project].forEach((item,i)=>entries.set(g+"."+(i+1),item)));
  for (const [id,item] of Object.entries(aiWorkshops)) entries.set("workshop."+id,item);
  assert.deepEqual(Object.keys(aiStageExamples).sort(),[...entries.keys()].sort());
  assert.equal(entries.size,80);
  for (const [id,item] of entries) {
    const example = aiStageExamples[id], help = aiPractice[id];
    assert.notEqual(example[0],item.question,id);
    assert.notEqual(example[0],help.extra.question,id);
    pair("ai",item.title,Number(id.split(".")[0])<=2,example,item.task || item.brief,help.check);
  }
});

test("the shared walkthrough runs locally and cannot write grades or start a recording", () => {
  for (const script of ["course","figures","stage"]) {
    const code = read("assets/lesson-stage/"+script+".js");
    new vm.Script(code);
    assert.doesNotMatch(code,/localStorage|sessionStorage|indexedDB|K12Family|K12Assessment|fetch\(|sendBeacon|getUserMedia|MediaRecorder/);
  }
  for (const subject of ["english","ai","computer-science"]) {
    const html=read(subject+"/index.html");
    for (const file of ["course.js","stage.js","stage.css",...(subject==="english"?[]:["figures.js"])])
      assert.ok(html.includes("../assets/lesson-stage/"+file), subject+" "+file);
  }
});
