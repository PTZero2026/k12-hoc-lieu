"use strict";

const FamilyBackup = (() => {
  const fail = () => { throw Error("Tệp không đúng định dạng sao lưu VNEST K12 hoặc chứa dữ liệu bị hỏng."); };
  const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const integer = (n,min,max) => Number.isInteger(n) && n >= min && n <= max;
  const validId = id => typeof id === "string" && /^[a-zA-Z0-9_-]+$/.test(id);
  const time = n => Number.isFinite(n) && n >= 0 && n <= 8640000000000000;
  const answer = a => object(a) && typeof a.correct === "boolean" && time(a.at) && integer(a.choice,0,2);
  const strings = list => Array.isArray(list) && list.every(v => typeof v === "string");

  function checkAttempt(a, submitted) {
    if (!object(a) || !validId(a.id) || !time(a.started) || !Array.isArray(a.items) || a.items.length !== 5 ||
        !Array.isArray(a.answers) || a.answers.length !== 5) fail();
    a.items.forEach((item,i) => {
      if (!object(item) || !integer(item.lesson,1,35) || typeof item.prompt !== "string" ||
          typeof item.skill !== "string" || !Array.isArray(item.choices) || !item.choices.every(v => typeof v === "string")) fail();
      const v = a.answers[i], choices = item.choices;
      if (!["choice","order","number"].includes(item.kind)) fail();
      if (item.kind === "order") {
        if (!Array.isArray(item.solution) || item.solution.length !== choices.length ||
            !item.solution.every(word => choices.includes(word))) fail();
        if (v !== null && (!Array.isArray(v) || !v.every(j => integer(j,0,choices.length-1)) || new Set(v).size !== v.length)) fail();
        if (submitted && v?.length !== choices.length) fail();
      } else {
        if (typeof item.solution !== "string") fail();
        if (item.kind === "choice" && (!choices.includes(item.solution) || (v !== null && !integer(v,0,choices.length-1)))) fail();
        if (item.kind === "number" && v !== null && typeof v !== "string") fail();
      }
      if (submitted && v === null) fail();
    });
    if (submitted && (!time(a.finished) || !integer(a.score,0,10) || !Array.isArray(a.correct) ||
        a.correct.length !== 5 || !a.correct.every(v => typeof v === "boolean") || a.score !== 2*a.correct.filter(Boolean).length)) fail();
    if (a.aiFeedback && (!integer(a.aiFeedback.lesson,1,35) || typeof a.aiFeedback.feedback !== "string" ||
        typeof a.aiFeedback.nextStep !== "string")) fail();
    const p = a.practice;
    if (p && (!submitted || !Array.isArray(p.lessons) || !integer(p.lessons.length,1,2) ||
        !p.lessons.every(n => a.items.some((item,i) => item.lesson === n && !a.correct[i])) ||
        new Set(p.lessons).size !== p.lessons.length || !time(p.seen) || (p.started && !time(p.started)) ||
        !Array.isArray(p.answers) || !p.answers.every(answer) || p.answers.length > p.lessons.length || (p.answers.length && !p.started) ||
        (!!p.finished !== (p.answers.length === p.lessons.length)) || (p.finished && !time(p.finished)) ||
        (p.recall && (!p.finished || !answer(p.recall))))) fail();
  }

  function checkScience(records) {
    for (const [key, r] of Object.entries(records)) {
      if (!object(r)) fail();
      if (key === "prefs") {
        if (!integer(r.grade,0,12) || !object(r.recent) || !Object.entries(r.recent).every(([g,n]) =>
          /^(?:[0-9]|1[0-2])$/.test(g) && integer(n,1,35))) fail();
        continue;
      }
      const m = /^(lesson|exam)\.([0-9]|1[0-2])\.([1-9][0-9]?)$/.exec(key);
      if (!m || +m[3] > (m[1] === "exam" ? 6 : 35)) fail();
      if (m[1] === "exam") {
        if (!Array.isArray(r.history)) fail();
        if (r.draft) checkAttempt(r.draft,false);
        r.history.forEach(a => checkAttempt(a,true));
      } else {
        const lab = r.experiment;
        if (["note","grid","prediction","reflection"].some(k => r[k] != null && typeof r[k] !== "string") ||
            (r.attempts != null && !integer(r.attempts,0,Number.MAX_SAFE_INTEGER)) ||
            (r.studyDays && (!Array.isArray(r.studyDays) || !r.studyDays.every(time))) ||
            (r.code && (!object(r.code) || ["program","output","stdin","csv"].some(k => r.code[k] != null && typeof r.code[k] !== "string"))) ||
            (lab && (!object(lab) || (lab.result != null && typeof lab.result !== "string") ||
              (lab.loops != null && !integer(lab.loops,1,8)) ||
              (lab.rows && (!Array.isArray(lab.rows) || !lab.rows.every(strings))) ||
              (lab.commands && (!Array.isArray(lab.commands) || !lab.commands.every(v => integer(v,0,5)))) ||
              (lab.booked && !strings(lab.booked)) ||
              (lab.dayA && (!Array.isArray(lab.dayA) || lab.dayA.length !== 3 || !lab.dayA.every(v => v === null || Number.isFinite(v))))))) fail();
      }
    }
  }
  function checkTutor(tutor) {
    const only = (obj, keys) => object(obj) && Object.keys(obj).every(k => keys.includes(k));
    const lesson = i => integer(i,0,23);
    const day = n => integer(n,0,1000000);
    const issues = ["","hearing","meaning","reason","words","grammar","fluency"];
    const actions = ["listen","talk","use","recall","voice","ask","verify","transfer","extra","dialogue","question","mission"];
    const validHelp = w => (w.aid === undefined || integer(w.aid,1,3)) &&
      (w.issue === undefined || issues.includes(w.issue));
    if (!object(tutor)) fail();
    for (const [grade, state] of Object.entries(tutor)) {
      if (!/^\d$/.test(grade) || !lessons[grade] || !only(state,["base","cards","log","work","role","practice","checks","memory","dialogues","missions"]) ||
          !Array.isArray(state.base) || state.base.length > 5 || !state.base.every((m,n) => integer(m,0,2) || (m === null && (n === 0 || n === 2))) ||
          !object(state.cards) || !Array.isArray(state.log) || state.log.length > 2000) fail();
      if (state.missions !== undefined) {
        if (!object(state.missions)) fail();
        const validMarks = ms => Array.isArray(ms) && ms.every(v=>integer(v,0,2));
        for (const [key,v] of Object.entries(state.missions)) {
          if (!/^[0-5]$/.test(key) || !only(v,["marks","aid","issue","done"]) ||
              !validMarks(v.marks) || v.marks.length>4 || !validHelp(v) ||
              (v.done!==undefined && (!only(v.done,["day","marks"]) || !day(v.done.day) ||
                !validMarks(v.done.marks) || v.done.marks.length!==5))) fail();
        }
      }
      if (state.dialogues !== undefined) {
        if (!object(state.dialogues)) fail();
        for (const [key,d] of Object.entries(state.dialogues)) {
          if (String(+key)!==key || !lesson(+key) || !only(d,["branch","marks","aid","issue"]) ||
              !integer(d.branch,0,1) || !validHelp(d) || !Array.isArray(d.marks) ||
              d.marks.length >= (+grade<3 ? 4 : +grade<6 ? 5 : 6) || !d.marks.every(m=>integer(m,0,2))) fail();
        }
      }
      if (state.memory !== undefined) {
        if (!object(state.memory)) fail();
        for (const [key,m] of Object.entries(state.memory)) {
          const [n,issue] = key.split("-");
          if (!lesson(+n) || !issue || !issues.includes(issue) || key !== (+n)+"-"+issue ||
              !only(m,["kind","day","days","checked","solo"]) || !actions.includes(m.kind) ||
              !day(m.day) || !integer(m.days,1,Number.MAX_SAFE_INTEGER) ||
              [m.checked,m.solo].some(d=>d !== undefined && !day(d))) fail();
        }
      }
      for (const [key,c] of Object.entries(state.cards)) {
        if (String(+key) !== key || !lesson(+key) || !only(c,["stage","due"]) ||
            !day(c.due) || !integer(c.stage,0,3)) fail();
      }
      for (const e of state.log) {
        if (!object(e) || !day(e.day) || !lesson(e.i)) fail();
        if (e.kind === "device") {
          if (!only(e,["day","i","kind","phase","mark","issue","ai"]) || !actions.includes(e.phase) ||
              e.mark !== null || e.issue !== "" || e.ai !== false) fail();
          continue;
        }
        if (!only(e,["day","i","kind","mark","issue","ai","aid","adult","variant","repeat","local","part","seen","unheard"]) ||
            !actions.includes(e.kind) || !integer(e.mark,0,2) || !issues.includes(e.issue) ||
            typeof e.ai !== "boolean" || !validHelp(e) || (e.aid && e.mark === 2) ||
            (e.unheard !== undefined && (e.unheard !== true || e.kind !== "listen" || e.mark === 2 || e.ai)) ||
            (e.local !== undefined && (e.local !== true || e.ai || e.adult || !["dialogue","question","mission"].includes(e.kind))) ||
            (e.kind==="mission" ? !integer(e.part,0,4) || e.i%4!==Math.min(3,e.part) ||
              (e.seen!==undefined && e.seen!==true) : e.part!==undefined || e.seen!==undefined) ||
            (e.adult !== undefined && (e.adult !== true || e.ai || ["listen","voice","recall"].includes(e.kind))) ||
            (["ask","verify","transfer"].includes(e.kind) ? !integer(e.variant,0,1) : e.variant !== undefined) ||
            (e.repeat !== undefined && (e.repeat !== true || e.kind !== "transfer"))) fail();
      }
      const w = state.work;
      if (w !== undefined && (!only(w,["i","step","help","miss","aid","issue","read"]) || !lesson(w.i) || !validHelp(w) ||
          !["listen","phrase","talk","use"].includes(w.step) || typeof w.help !== "boolean" ||
          (w.read !== undefined && (w.read !== true || w.step !== "listen")) || !integer(w.miss,0,2))) fail();
      if (state.practice !== undefined) {
        if (!object(state.practice)) fail();
        for (const [key,p] of Object.entries(state.practice)) {
          if (String(+key) !== key || !lesson(+key) || !only(p,["step","aid","issue"]) ||
              !["talk","use"].includes(p.step) || !validHelp(p)) fail();
        }
      }
      const r = state.role;
      if (r !== undefined && (!only(r,["i","step","variant","aid","issue"]) || !lesson(r.i) ||
          !["ask","verify"].includes(r.step) || !integer(r.variant,0,1) || !validHelp(r))) fail();
      if (state.checks !== undefined) {
        if (!object(state.checks)) fail();
        for (const [key,c] of Object.entries(state.checks)) {
          if (String(+key) !== key || !lesson(+key) || !only(c,["due","round","aid","issue","opened"]) ||
              !integer(c.due,0,8640000000000000) || !integer(c.round,0,1000000) || !validHelp(c) ||
              (c.opened !== undefined && c.opened !== true) || (!c.due && (c.opened || c.aid || c.issue || !c.round))) fail();
        }
      }
    }
  }
  function checkEnglish(p) {
    const validKey = key => /^(\d)-(0|[1-9]\d?)$/.test(key) && !!lessons[key.split("-")[0]]?.[key.split("-")[1]];
    if (!object(p) || !integer(p.grade,0,lessons.length-1) || !Array.isArray(p.cursor) || p.cursor.length !== 2 ||
        !p.cursor.every(Number.isInteger) || !validKey(p.cursor.join("-")) || !object(p.history) || !object(p.drafts)) fail();
    if (p.tutor !== undefined) checkTutor(p.tutor);
    for (const [key,d] of Object.entries(p.drafts)) {
      if (!validKey(key) || !object(d) || !validId(d.id) || !["listen","pick","speak"].includes(d.phase) ||
          (d.aiAnswer !== undefined && (typeof d.aiAnswer !== "string" || d.aiAnswer.length > 4000)) ||
          !Array.isArray(d.answers) || !d.answers.every(v => integer(v,0,2)) ||
          !Array.isArray(d.order) || d.order.length !== 3 || !d.order.every(v => integer(v,0,2)) || new Set(d.order).size !== 3) fail();
    }
    for (const [key,runs] of Object.entries(p.history)) {
      if (!validKey(key) || !Array.isArray(runs)) fail();
      for (const r of runs) {
        if (!object(r) || (!r.legacy && (!validId(r.id) || !time(r.time))) ||
            (r.id != null && !validId(r.id)) ||
            (r.saved && !validId(r.id)) || (r.heard && typeof r.heard !== "string") || (r.time != null && !time(r.time))) fail();
      }
    }
  }

  function dataUrl(blob) {
    return new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  function snapshot(db, id, includeAudio) {
    return new Promise((resolve,reject) => {
      const tx = db.transaction(["profiles","audio"]);
      const req = tx.objectStore("profiles").get(id), blobs = [];
      req.onsuccess = () => {
        const p = req.result;
        if (!p) { tx.abort(); return; }
        for (const [key,runs] of Object.entries(p.history)) for (const run of runs) {
          if (!run.saved) continue;
          if (!includeAudio) { run.saved = false; continue; }
          const suffix = key + "/" + run.id;
          const clip = tx.objectStore("audio").get(id + "/" + suffix);
          clip.onsuccess = () => {
            if (clip.result) blobs.push([suffix,clip.result]);
            else run.saved = false;
          };
        }
      };
      tx.oncomplete = () => resolve({profile:req.result, blobs});
      tx.onabort = () => reject(tx.error || Error("Chưa đọc được hồ sơ Tiếng Anh."));
    });
  }
  async function create(db, child, includeAudio) {
    const science = K12Family.records(child.science);
    const {profile, blobs} = await snapshot(db,child.english,includeAudio);
    const {grade,cursor,history,drafts} = profile;
    const audio = [];
    for (const [key,blob] of blobs) audio.push({key, data: await dataUrl(blob)});
    return {format:"vnest-k12",version:1,created:Date.now(),name:child.name,avatar:child.avatar,
      english:{grade,cursor,history,drafts,...(profile.tutor && {tutor:profile.tutor})},science,ai:K12Family.aiRecords(child.id),audio};
  }
  function parse(source) {
    let data;
    try {
      data = JSON.parse(source,(key,value) => {
        if (["__proto__","constructor","prototype"].includes(key)) fail();
        return value;
      });
    } catch { fail(); }
    if (!data || data.format !== "vnest-k12" || data.version !== 1 || typeof data.name !== "string" ||
        !data.name.trim() || data.name.length > 36 || !K12Family.avatars.includes(data.avatar) ||
        !object(data.science) || !Array.isArray(data.audio)) fail();
    checkScience(data.science);
    checkEnglish(data.english);
    if (data.ai !== undefined) {
      if (!object(data.ai)) fail();
      for (const [key,r] of Object.entries(data.ai)) {
        const workshop = key.startsWith("workshop.") && Object.hasOwn(aiWorkshops,key.slice("workshop.".length));
        if ((!workshop && !/^(?:[0-9]|1[0-2])\.[1-5]$/.test(key)) || !object(r) || !time(r.opened) ||
            (r.done !== undefined && !time(r.done)) ||
            (r.practiceNote !== undefined && (typeof r.practiceNote !== "string" || r.practiceNote.length > 4000))) fail();
        if (r.draft !== undefined) {
          const fields = workshop && aiWorkshops[key.slice("workshop.".length)].worksheet?.fields;
          if (!fields || !object(r.draft)) fail();
          for (const [id,text] of Object.entries(r.draft)) {
            const field = fields.find(f => f.id === id);
            if (!field || typeof text !== "string" || text.length > field.limit) fail();
          }
        }
        if (key.endsWith(".5")) {
          if (r.passed !== undefined || (r.checks !== undefined && !integer(r.checks,0,7)) ||
              (r.done !== undefined && r.checks !== 7)) fail();
        } else if (r.checks !== undefined || (r.passed !== undefined && r.passed !== true) ||
            (r.done !== undefined && !r.passed)) fail();
      }
    }
    const clips = new Set(Object.entries(data.english.history).flatMap(([k,runs]) =>
      runs.filter(r => r.saved).map(r => k + "/" + r.id)));
    const audio = data.audio.map(clip => {
      if (!object(clip) || !clips.delete(clip.key) || typeof clip.data !== "string") fail();
      const comma = clip.data.indexOf(",");
      const header = clip.data.slice(0,comma);
      if (!/^data:(?:audio\/[\w.+-]+|video\/(?:webm|mp4)|application\/octet-stream)(?:;codecs=[\w.,="-]+)?;base64$/i.test(header)) fail();
      let bytes;
      try { bytes = Uint8Array.from(atob(clip.data.slice(comma+1)),c => c.charCodeAt(0)); } catch { fail(); }
      return [clip.key,new Blob([bytes],{type:header.slice(5,-7)})];
    });
    if (clips.size) fail();
    return {data,audio};
  }
  function counts(data) {
    const entries = Object.entries(data.science);
    const enKeys = new Set([...Object.keys(data.english.drafts),...Object.keys(data.english.history)]);
    const exams = entries.filter(([k]) => k.startsWith("exam."));
    const ai = Object.values(data.ai || {}).filter(r => r.done).length;
    return `${enKeys.size} bài Tiếng Anh · ${entries.filter(([k]) => k.startsWith("lesson.")).length} tiết máy tính · ${exams.reduce((n,[,r])=>n+r.history.length,0)} lượt thi · ${data.audio.length} bản thu · ${ai} bài AI đã hoàn thành`;
  }
  return {create,parse,counts};
})();
