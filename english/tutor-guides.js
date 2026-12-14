"use strict";

// Each grade has 24 aligned lessons. No learner content is used to build a turn.
// For both probes the first option is correct. The UI shuffles it with the distractor.
const TutorGuides = (() => {
  const grades = {};
  function add(grade, rows) {
    grades[grade] = rows.map(({meaning,reason,hint,ask,verify,later,opening}) => {
      const [clip,...a] = meaning;
      const probes = [a,reason].map(([question,right,other,why,art]) =>
        ({question, choices:[right,other], why, art}));
      return {clip,probes,hint,ask,verify,later,opening};
    });
  }
  const get = (grade,i) => grades[grade][i];
  function turn(grade,i,kind,variant = 0) {
    const unit = get(grade,i);
    if (kind === "ask" || kind === "transfer") {
      const [prompt,task,example] = kind === "ask" ? unit.ask : unit.later[variant];
      return {prompt,task,example,situation:prompt};
    }
    if (kind === "verify") {
      const [answer,good,mistake,task,example] = unit.verify;
      const claim = variant === 0 ? good : mistake;
      const lead = grade < 3 ? ["Yes! ", "No. "] : ["That’s right. ", "Not quite. "];
      return {
        situation:unit.ask[0], prompt:answer + " " + claim, task,
        example:lead[variant] + example,
      };
    }
    return tutorTurn(grade,i,kind === "use");
  }
  // Hints grow from meaning to a sentence opening. Do not display the solution
  // at the word stage, even on short prompts such as "Where is it?".
  function hints(grade,i,kind,t) {
    const unit = get(grade,i);
    const first = kind === "verify" ? unit.verify[4] : t.example;
    const words = first.split(/\s+/);
    // Offer a longer frame when a short reply would give away the target word.
    const frame = kind === "talk" && unit.opening;
    if (words.length === 1 && ["dialogue","question","mission"].includes(kind)) {
      const letter=first[0].toUpperCase(), asking=first.endsWith("?");
      const spoken=(asking ? "Từ để hỏi" : "Từ cần nói")+" bắt đầu bằng chữ "+letter+".";
      return {cue:t.task,start:letter+"…"+(asking ? "?" : ""),spoken};
    }
    const request = grade < 3 && words.length === 2 && /^please[.!]?$/i.test(words[1]);
    const start = frame ? frame + " …" :
      request ? "… please." :
      words.length === 1 ? "It’s …" :
      kind === "talk" && grade === 6 && i === 19 ? "At …" :
      words.slice(0,Math.min(grade < 3 ? 1 : 2,words.length-1)).join(" ").replace(/[.,!?]$/,"") + " …";
    const cue = kind === "talk" ? unit.probes[1].question :
      kind === "use" ? unit.hint : kind === "ask" ? unit.ask[3] :
      kind === "verify" ? unit.verify[5] : kind === "transfer" ?
        unit.later.find(([prompt])=>prompt === t.prompt)[3] : t.task;
    return {cue,start};
  }
  return {add,get,turn,hints};
})();
