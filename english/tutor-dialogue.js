"use strict";

// The first row offers two routes. Later rows hold the partner's line,
// a possible response and a goal. {left|right} carries the child's choice
// into later turns. Only authored lines are used to construct context.
const TutorDialogue = (() => {
  const grades = [];
  const add = (grade,scenes) => { grades[grade] = scenes; };
  const count = (g,i) => grades[g][i].length;
  function turn(g,i,index,branch) {
    const rows = grades[g][i];
    const [opening,...labels] = rows[0];
    const choices = labels.map(label=>label.split("|")[0]);
    const art = labels.map(label=>label.split("|")[1]);
    if (!index) return {prompt:opening,choices,art,
      task:g < 3 ? "Con nói một lựa chọn hoặc chạm vào hình nhé." :
        "Nói hoặc chọn một phương án. Cú sẽ tiếp tục theo lựa chọn của em."};
    const fill = s => s.replace(/\{([^|{}]+)\|([^|{}]+)\}/g,(_,a,b)=>branch ? b : a);
    const [prompt,example,task] = rows[index].map(fill);
    const situation = [opening,choices[branch],...rows.slice(1,index).map(r=>fill(r[0]))].join(" ");
    const kind = example.endsWith("?") ? "question" : "dialogue";
    return {prompt,example,task,kind,situation};
  }
  // A recognizer transcript is only evidence of matching words. Uncertain
  // choices and other valid ways to say something go to the learner for review.
  const small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const tens = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  function number(n) {
    return n<20 ? small[n] : tens[Math.floor(n/10)]+(n%10 ? " "+small[n%10] : "");
  }
  function clean(s) {
    return s.toLowerCase().normalize("NFD").replace(/\p{Mark}/gu,"")
      .replace(/\b(\d{1,2}):([0-5]\d)\b/g,(_,h,m)=>number(+h)+
        (+m===0 ? " oclock" : (+m<10 ? " oh " : " ")+number(+m)))
      .replace(/\b\d{1,2}\b/g,d=>number(+d))
      .replace(/[’']/g,"'").replace(/\bi'm\b/g,"i am").replace(/\bit's\b/g,"it is")
      .replace(/\b(you|we|they)'re\b/g,"$1 are").replace(/\b(i|you|he|she|we|they)'ll\b/g,"$1 will")
      .replace(/'/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function route(t,text) {
    const spoken = " "+clean(text)+" ";
    if (/\b(not|never|neither|dont|wont|isnt|wasnt|wouldnt|didnt|cant|cannot|couldnt|no|instead of|except)\b/.test(spoken)) return -1;
    const hits = t.choices.map(label=>spoken.includes(" "+clean(label)+" "));
    return hits[0]===hits[1] ? -1 : hits.indexOf(true);
  }
  function matches(t,spoken) {
    return !!clean(spoken) && clean(spoken) === clean(t.example);
  }
  function choose(state,i,branch) {
    state.dialogues ??= {};
    state.dialogues[i] = {branch,marks:[]};
  }
  function assist(state,i,n,issue) {
    const work = state.dialogues[i];
    work.aid = Math.max(n,work.aid || 0);
    if (issue) work.issue = issue;
  }
  function finish(state,g,i,trial,mark,source) {
    const work = state.dialogues[i];
    const t = turn(g,i,work.marks.length+1,work.branch);
    if (mark===2 && trial.aid) mark=1;
    TutorPlan.record(state,i,t.kind,mark,trial.issue || (mark===0 ? "fluency" : ""),source==="ai",
      TutorPlan.day(),{aid:trial.aid,adult:source==="adult",local:source==="local"});
    work.marks.push(mark);
    delete work.aid;
    delete work.issue;
    if (work.marks.length+1 === count(g,i)) {
      delete state.dialogues[i];
      return work;
    }
  }
  return {add,count,turn,route,matches,choose,assist,finish};
})();
