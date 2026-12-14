"use strict";

// Each mission follows one block of four lessons. The fifth turn changes
// a constraint and asks for a new spoken product. No answers are stored.
const TutorMissions = (() => {
  const grades = [];
  function add(grade,rows) {
    grades[grade] = rows.map(([[title,goal,home],...steps])=>({title,goal,home,steps}));
  }
  const get = (g,id)=>grades[g][id];
  const count = (g,id)=>get(g,id).steps.length;
  const group = i=>Math.floor(i/4);
  const lesson = (id,n)=>id*4+Math.min(3,n);
  function turn(g,id,n) {
    const {goal,steps} = get(g,id);
    const [prompt,example,task] = steps[n];
    const situation = [goal,...steps.slice(0,n).map(s=>s[0])].join(" ");
    return {prompt,example,task,situation,kind:"mission",lesson:lesson(id,n)};
  }
  function list(profile,g,state) {
    const learned = new Set(Object.keys(state.checks || {}).map(Number));
    for (const e of state.log) {
      if (["use","verify","transfer"].includes(e.kind) ||
          (["dialogue","question"].includes(e.kind) && !state.dialogues?.[e.i])) learned.add(e.i);
    }
    return grades[g].map((mission,id)=>{
      const work=state.missions?.[id];
      const trained = Array.from({length:4},(_,j)=>{
        const i=lesson(id,j);
        return learned.has(i) || !!profile.history?.[g+"-"+i]?.length;
      });
      const ready=trained.every(Boolean);
      return {...mission,id,trained,ready,done:work?.done,progress:work?.marks.length || 0,
        ongoing:!!(work?.marks.length || work?.aid)};
    });
  }
  function recommend(rows) {
    return rows.find(m=>m.ongoing) || rows.find(m=>m.ready && !m.done);
  }
  function point(state,id) {
    state.missions ??= {};
    return state.missions[id] ??= {marks:[]};
  }
  function assist(state,id,n,issue) {
    const work=point(state,id);
    work.aid=Math.max(n,work.aid || 0);
    if (issue) work.issue=issue;
  }
  function finish(state,g,id,trial,mark,source) {
    const work=point(state,id), part=work.marks.length;
    if (mark===2 && trial.aid) mark=1;
    const day=TutorPlan.day();
    TutorPlan.record(state,lesson(id,part),"mission",mark,trial.issue || (mark===0 ? "fluency" : ""),
      source==="ai",day,{part,seen:!!work.done || trial.seen,aid:trial.aid,adult:source==="adult",local:source==="local"});
    work.marks.push(mark);
    delete work.issue;
    delete work.aid;
    if (work.marks.length===count(g,id)) {
      work.done={day,marks:work.marks};
      work.marks=[];
      return work.done;
    }
  }
  return {add,get,count,group,lesson,turn,list,recommend,assist,finish};
})();
