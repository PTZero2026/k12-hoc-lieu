import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = vm.createContext({ Blob, atob });
for (const file of ["english/curriculum.js", "ai/workshops.js", "assets/family.js", "assets/home/backup.js"]) {
  vm.runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), context);
}
const backup = vm.runInContext("FamilyBackup",context);
const saved = () => ({
  format:"vnest-k12", version:1, name:"An", avatar:"🐻",
  english:{
    grade:1,cursor:[1,0],
    history:{"1-0":[{id:"take",time:123,attempts:1,saved:true}],"0-2":[{legacy:true}]},
    drafts:{"1-0":{id:"open",phase:"pick",order:[2,1,0],answers:[1]}}
  },
  audio:[{key:"1-0/take",data:"data:audio/webm;codecs=opus;base64,AQID"}],
  science:{
    "prefs":{grade:1,recent:{"1":2}},
    "lesson.1.2":{done:true,note:"Bài làm",studyDays:[123]},
    "exam.1.1":{draft:null,history:[{
      id:"exam-a",started:100,finished:120,score:0,answers:[1,1,1,1,1],correct:Array(5).fill(false),
      items:Array.from({length:5},(_,i)=>({lesson:i+1,skill:"Kỹ năng",kind:"choice",prompt:"Câu hỏi",solution:"A",choices:["A","B"]})),
      practice:{seen:125,started:130,finished:140,lessons:[1],answers:[{choice:0,correct:true,at:140}],recall:{choice:2,correct:false,at:100000000}}
    }]}
  }
});

test("tutor roles, interrupted checks and help levels round trip without learner text or recordings",()=>{
  const input=saved();
  const entry={day:21001,i:2,mark:1,issue:"reason",ai:false,variant:1};
  const profile={
    base:[null,0,2,1,1], cards:{},
    missions:{4:{marks:[1,2,1,0],aid:3,issue:"grammar",done:{day:21001,marks:[2,1,2,2,2]}}},
    dialogues:{1:{branch:0,marks:[2,1,0,1,2],aid:1,issue:"hearing"}},
    memory:{"2-hearing":{day:21001,kind:"listen",days:2,checked:21002,solo:21003}},
    work:{i:2,step:"listen",help:true,miss:0,read:true},
    practice:{3:{step:"use",aid:3,issue:"fluency"}},
    role:{i:3,step:"verify",variant:0,aid:1,issue:"meaning"},
    checks:{0:{due:0,round:1},2:{due:1797300000000,round:1,aid:2,issue:"reason",opened:true}},
    log:[{...entry,kind:"transfer",aid:1,adult:true},{...entry,kind:"ask",ai:true},
      {...entry,kind:"verify",aid:2},{...entry,kind:"transfer",repeat:true},
      {day:21001,i:5,kind:"device",phase:"listen",mark:null,issue:"",ai:false},
      {day:21001,i:5,kind:"extra",mark:2,issue:"",ai:false},
      {day:21001,i:2,kind:"listen",mark:1,issue:"",ai:false,unheard:true},
      {day:21001,i:19,kind:"mission",part:4,mark:2,issue:"",ai:false,local:true,seen:true},
      {day:21001,i:1,kind:"dialogue",mark:2,issue:"",ai:false,local:true}],
  };
  input.english.tutor={7:profile};
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.english.tutor)),input.english.tutor);
  for (const edit of [
    s=>s.log.at(-3).unheard=1, s=>s.log.at(-3).mark=2, s=>s.log.at(-1).unheard=true,
    s=>s.missions[6]=s.missions[4], s=>s.missions[4].marks.push(2), s=>s.missions[4].done.marks.pop(),
    s=>s.missions[4].done.text="private", s=>s.missions[4].done.day=-1, s=>s.missions[4].answer="private",
    s=>s.log.at(-2).part=0, s=>s.log.at(-2).seen=1, s=>s.log.at(-1).seen=true,
    s=>s.dialogues[1].recording="data:", s=>s.dialogues[1].marks.push(2),
    s=>s.dialogues[1].branch=2, s=>s.dialogues[1].marks[0]=-1, s=>s.log.at(-1).ai=true,
    s=>s.log.at(-1).adult=true, s=>s.log.at(-1).kind="talk",
    s=>s.memory["2-hearing"].transcript="private", s=>s.memory["2-hearing"].days=0,
    s=>s.memory["2-hearing"].kind="device", s=>s.memory["24-grammar"]=s.memory["2-hearing"],
    s=>s.memory["0-secret"]=s.memory["2-hearing"], s=>s.memory["2-hearing"].solo="never",
    s=>s.role.i=-1, s=>s.role.step="use", s=>s.role.variant=2, s=>s.role.aid=4,
    s=>s.role.answer="secret", s=>s.role.transcript="secret", s=>s.checks[2].prompt="secret",
    s=>s.checks[2].due=-3, s=>s.checks[2].round=1.5, s=>s.checks[2].opened=1, s=>s.checks[0].opened=true,
    s=>s.checks["24"]=s.checks[2], s=>s.checks[2].issue="secret", s=>s.log[1].audio="secret",
    s=>s.log[0].adult="yes", s=>s.log[0].ai=true, s=>s.log[0].mark=2, s=>delete s.log[0].variant,
    s=>s.log[2].repeat=true, s=>s.log[4].phase="unrelated", s=>s.log[4].mark=0,
    s=>s.practice[3].step="verify", s=>s.practice[3].text="secret", s=>s.practice[3].aid=0,
    s=>s.work.step="phrase", s=>s.base[1]=null,
  ]){
    const copy=structuredClone(input);
    edit(copy.english.tutor[7]);
    assert.throws(()=>backup.parse(JSON.stringify(copy)),/định dạng/,String(edit));
  }
});

test("backup preserves completed, in-progress and legacy work, pilot evidence and recording bytes",async () => {
  const input = saved(), {data,audio} = backup.parse(JSON.stringify(input));
  assert.deepEqual(JSON.parse(JSON.stringify(data)),input);
  assert.deepEqual([...new Uint8Array(await audio[0][1].arrayBuffer())],[1,2,3]);
  assert.match(backup.counts(data),/2 bài Tiếng Anh · 1 tiết máy tính · 1 lượt thi · 1 bản thu/);
});

test("a recording-free export and a partly answered order question can be restored",() => {
  const input = saved(), exam = input.science["exam.1.1"];
  input.english.history["1-0"][0].saved=false;
  input.audio=[];
  const item = {lesson:5,skill:"Mở lại",prompt:"Xếp thẻ",kind:"order",solution:["Mở","Chọn"],choices:["Chọn","Mở"]};
  exam.draft = {id:"draft",started:150,items:Array(5).fill(item),answers:[[1],null,null,null,null]};
  assert.doesNotThrow(()=>backup.parse(JSON.stringify(input)));
});

test("unfinished English AI answers survive backup and have the same limit as the editor", () => {
  const input = saved(), draft = input.english.drafts["1-0"];
  draft.aiAnswer = "I chose the park.";
  assert.equal(backup.parse(JSON.stringify(input)).data.english.drafts["1-0"].aiAnswer, draft.aiAnswer);
  for (const invalid of [false, "x".repeat(4001)]) {
    draft.aiAnswer = invalid;
    assert.throws(() => backup.parse(JSON.stringify(input)), /định dạng/);
  }
});

test("old and new English reply drafts keep their question, clue and work in other subjects", () => {
  const input = saved();
  const reply = { id:"older", phase:"pick", order:[1,0,2], answers:[2], lineOpen:true, lineIndex:0 };
  input.english.drafts["6-1"] = reply;
  input.english.drafts["7-1"] = { ...reply, id:"newer", replyCheck:true, clueLine:0 };
  input.science["lesson.7.14"] = {
    stage:1, prediction:"Tra lại sau khi lưu", note:"Em đã đọc tệp",
    code:{program:"print(17)", stdin:"", output:"17", csv:"ma,ten,nguoi_muon\nS03,Gió,B07\n"}
  };
  input.science["lesson.2.28"] = { experiment:{ commands:[3,0], loops:2, result:"4 phách" } };
  input.ai = { "7.5":{ opened:123, checks:5, practiceNote:"So ngày trên hai thông báo" } };
  const {data} = backup.parse(JSON.stringify(input));
  assert.deepEqual(JSON.parse(JSON.stringify(data)),input);
  assert.equal(Object.hasOwn(data.english.drafts["6-1"],"replyCheck"),false);
});

test("AI lessons and project drafts round-trip without accepting other profiles or invalid completion",() => {
  const input = saved();
  input.ai = {"0.1":{opened:123,passed:true,done:124},"12.5":{opened:130,checks:3,practiceNote:"Phiếu thử của em"}};
  const {data} = backup.parse(JSON.stringify(input));
  assert.deepEqual(JSON.parse(JSON.stringify(data.ai)),input.ai);
  assert.match(backup.counts(data),/1 bài AI đã hoàn thành/);
  for (const [key,record] of [["other.0.1",{opened:0}],["13.1",{opened:1}],["0.1",{opened:2,done:3}],
      ["12.5",{opened:4,checks:1,done:5}],["0.5",{opened:1,checks:8}],["7.1",{opened:1,practiceNote:42}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:record}})),/định dạng/);
  }
});

test("workshop progress round-trips beside grade lessons and rejects unknown or incomplete records", () => {
  const input = saved();
  input.ai = {"workshop.chatgpt":{opened:1,passed:true,done:2},"workshop.teachable-machine":{opened:3},"12.5":{opened:4,checks:3}};
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.ai)),input.ai);
  for (const [key,record] of [["workshop.unknown",{opened:1}],["workshop.constructor",{opened:1}],
      ["workshop.chatgpt",{opened:1,done:3}],["workshop.gemini",{opened:1,checks:7}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:record}})),/định dạng/);
  }
});

test("book exchange workshops restore partial drafts and reject unexpected fields", () => {
  const input = saved();
  input.ai = {
    "workshop.thiet-ke-giao-dien":{opened:1,draft:{details:"Xem sách"}},
    "workshop.viet-bao-truong":{opened:2,passed:true,done:3,draft:{headline:"Tin thư viện",body:"Bài của em"}},
    "workshop.lam-infographic":{opened:4,draft:{ticket:"Đổi sách lấy phiếu"}}
  };
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.ai)),input.ai);
  for (const [key,draft] of [["workshop.chatgpt",{}],["workshop.lam-infographic",{body:"Tin"}],
      ["workshop.viet-bao-truong",{headline:"a".repeat(121)}],["workshop.thiet-ke-giao-dien",{details:7}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:{opened:1,draft}}})),/định dạng/);
  }
});

test("final exams can restore practice on a missed project lesson and an earlier stage", () => {
  const input = saved(), exam = input.science["exam.1.1"];
  delete input.science["exam.1.1"];
  input.science["exam.12.6"] = exam;
  const a = exam.history[0];
  a.items[0].lesson=33;
  a.items[1].lesson=14;
  a.practice.lessons=[33,14];
  a.practice.answers.push({choice:1,correct:false,at:140});
  assert.doesNotThrow(()=>backup.parse(JSON.stringify(input)));
  a.correct[1]=true;
  a.score=2;
  assert.throws(()=>backup.parse(JSON.stringify(input)),/định dạng/);
});

test("tutor backups retain preschool through grade nine with separate checkpoints and strict grade keys", () => {
  const input = saved();
  input.english.grade = 0;
  input.english.cursor = [0,23];
  const tutor = input.english.tutor = {};
  for (let g=0; g<=9; g++) {
    tutor[g] = {
      base:[2,1], cards:{}, log:[],
      role:{i:23,step:"verify",variant:g%2,issue:"reason",aid:1},
      checks:{23:{round:0,due:1797300000000+g}},
    };
  }
  const restored = backup.parse(JSON.stringify(input)).data.english;
  assert.deepEqual(JSON.parse(JSON.stringify(restored)),input.english);
  for (const key of ["-1","10","01"," 2","2.0","1x",""]) {
    const copy=structuredClone(input);
    copy.english.tutor[key] = tutor[0];
    assert.throws(()=>backup.parse(JSON.stringify(copy)),/định dạng/);
  }
  for (const grade of [0,1,2,3,8,9]) {
    const copy=structuredClone(input);
    copy.english.tutor[grade].role.transcript = "private";
    assert.throws(()=>backup.parse(JSON.stringify(copy)),/định dạng/);
  }
});

test("tutor records round trip by grade without conversation or recordings and reject invalid checkpoints", () => {
  const input = saved();
  const state = {base:[2,1,0,2,1],cards:{"3":{stage:1,due:20501}},
    log:[{i:3,kind:"talk",day:20500,mark:1,issue:"grammar",ai:true}],
    work:{i:3,step:"use",help:false,miss:0}};
  input.english.tutor={"4":state};
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.english.tutor)),input.english.tutor);
  for(const edit of [
    s=>s.work.i=24, s=>s.base.push(0), s=>s.log[0].answer="private", s=>s.log[0].kind="other",
    s=>s.cards["03"]=s.cards["3"], s=>s.cards["3"].stage=9,s=>s.work.step="complete",
    s=>s.log[0].ai=1,s=>s.log[0].issue="unknown"
  ]) {
    const copy=structuredClone(input);
    edit(copy.english.tutor["4"]);
    assert.throws(()=>backup.parse(JSON.stringify(copy)),/định dạng/);
  }
});

test("invalid data cannot target another profile, omit a claimed recording or corrupt a lesson",() => {
  for (const change of [
    p=>{p.version=2;},
    p=>{p.science["lesson.another.1.2"]={};},
    p=>{p.science["lesson.1.2"].experiment={rows:[["ok",{}]]};},
    p=>{p.english.cursor=[5,99];},
    p=>{p.english.drafts["1-0"].order=[0,1,1];},
    p=>{p.audio=[];},
    p=>{p.audio[0].key="1-0/other";},
    p=>{p.audio[0].data="data:text/html;base64,AQID";},
    p=>{p.science["exam.1.1"].history[0].aiFeedback={feedback:"ok",nextStep:"try",lesson:98};},
    p=>{p.science["exam.1.1"].history[0].practice.lessons=[1,9];}
  ]) {
    const input=saved();change(input);
    assert.throws(()=>backup.parse(JSON.stringify(input)),/định dạng/);
  }
});

