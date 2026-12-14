"use strict";

// Stored per learner and grade. A mark of 2 means independent, 1 supported, 0 needs practice.
// Calendar days are local to the learner, so tomorrow stays tomorrow across DST boundaries.
const TutorPlan = (() => {
  const intervals = [1, 3, 7, 14];
  const kinds = ["listen","talk","use","ask","verify","transfer","recall","voice"];
  const delay = 48 * 60 * 60 * 1000;
  const enabled = grade => Number.isInteger(grade) && grade >= 0 && grade <= 9;
  const empty = () => ({ base: [], cards: {}, log: [] });
  function day(date = new Date()) {
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  }
  function level(state) {
    const marks = state.log.filter(e => e.kind !== "voice" && e.kind !== "device" && !e.repeat).slice(-6).map(e => e.mark);
    if (marks.length < 2 && state.base.length < 5) return 1;
    // Each recent activity has twice the weight of an initial observation.
    const sample = state.base.filter(v => v != null).concat(marks,marks);
    const mean = sample.reduce((sum, n) => sum + n, 0) / sample.length;
    return mean < 1 ? 0 : mean >= 1.65 ? 2 : 1;
  }
  // Only compare different prompts in the same skill. A replay or a broken
  // device is never evidence for increasing/decreasing the amount of help.
  function support(state,kind) {
    const sample = [], seen = new Set();
    for (let n=state.log.length-1; n>=0 && sample.length<2; n--) {
      const e = state.log[n];
      if (e.kind !== kind || e.repeat) continue;
      const key = e.i + (kind === "transfer" ? "-" + e.variant : "");
      if (seen.has(key)) continue;
      seen.add(key);
      sample.push(e);
    }
    if (sample.length === 2) {
      const independent = sample.every(e => e.mark === 2);
      const aided = sample.every(e => e.mark < 2);
      const issue = aided && sample[0].issue === sample[1].issue ? sample[0].issue : "";
      return {level:independent ? 2 : aided ? 0 : 1, issue, observed:true};
    }
    const slots = kind === "listen" ? [0,2] : kind === "recall" ? [1,3] :
      kind === "talk" ? [4] : [];
    const base = slots.map(index => state.base[index]).filter(v => v != null);
    const initial = base.length === slots.length && base.length ? Math.round(base.reduce((a,b)=>a+b,0)/base.length) : 1;
    return {level:initial,issue:"",observed:false};
  }

  // Old profiles only stored local calendar days. Wait through the second
  // following day so the first check never arrives too early.
  function checks(state) {
    const result = {...state.checks};
    if (Object.keys(result).length < 24) {
      for (const e of state.log) {
        if (e.kind !== "use" || state.checks?.[e.i]) continue;
        const date = new Date(e.day*86400000);
        const end = new Date(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate()+1);
        result[e.i] = {due:end.getTime()+delay,round:0};
      }
    }
    return result;
  }
  function pending(state,now = Date.now()) {
    const list = checks(state);
    return Object.keys(list).map(Number).filter(i => list[i].due && list[i].due <= now)
      .sort((a,b) => list[a].due - list[b].due || a-b);
  }
  function checkpoint(state,i) {
    state.checks ??= {};
    return state.checks[i] ??= checks(state)[i] || {due:0,round:0};
  }
  // Commit exposure before showing the prompt. A return to an unfinished
  // question is still useful practice, but is no longer a first encounter.
  function beginCheck(state,i,now = Date.now()) {
    const check = checks(state)[i];
    if (!check?.due || check.due > now) return null;
    const attempt = {round:check.round, variant:check.round%2, reopened:!!check.opened};
    checkpoint(state,i).opened = true;
    return attempt;
  }
  function append(state,e) {
    state.log.push(e);
    if (state.log.length > 2000) state.log.shift();
  }
  function device(state,i,phase,today=day()) {
    append(state,{day:today,i,kind:"device",phase,mark:null,issue:"",ai:false});
  }
  // Repeat each skill with a more accessible or more demanding listening text.
  function diagnostic(g, base) {
    const n = base.length;
    const step = (n === 2 || n === 3) && base[n-2] != null ? (base[n-2] === 2 ? 1 : -1) : 0;
    // Keep the youngest learners in picture-based activities.
    const grade = Math.max(0,Math.min(g < 3 ? 2 : 9, g + step));
    return { grade, i: [0, 4, 10, 18, 1][n], kind: ["listen", "words", "listen", "words", "talk"][n] };
  }
  function addCard(state, i, today = day()) {
    state.cards[i] ??= { stage: 0, due: today + 1 };
  }
  function record(state, i, kind, mark, issue = "", ai = false, today = day(), details = {}) {
    const now = details.now ?? Date.now();
    const aid = details.aid || 0;
    if (aid && mark === 2) mark = 1;
    const row = {day:today,i,kind,mark,issue:mark === 2 ? "" : issue,ai};
    if (aid) row.aid = aid;
    if (details.adult && !ai) row.adult = true;
    if (kind === "ask" || kind === "verify") row.variant = details.variant ?? 0;
    if (kind === "use" || kind === "verify") {
      const check = checkpoint(state,i);
      // Subsequent work, an optional AI turn or a retry cannot push a deadline back.
      if (!check.due) check.due = now+delay;
    }
    if (kind === "transfer") {
      const check = checks(state)[i];
      if (!check?.due || check.due > now ||
          (details.round != null && details.round !== check.round)) return false;
      row.variant = check.round%2;
      if (check.round >= 2 || details.reopened) row.repeat = true;
      const complete = mark === 2 && !(details.reopened && check.round === 0);
      state.checks ??= {};
      state.checks[i] = {round:check.round+1,due:complete ? 0 : now+delay};
    }
    append(state,row);
    if (["ask","verify","transfer","extra"].includes(kind)) return true;
    if (kind === "recall") {
      const card = state.cards[i];
      // Early voluntary practice cannot advance the schedule.
      if (mark === 2 && card.due > today) return;
      card.stage = mark === 2 ? Math.min(card.stage + 1, intervals.length - 1) : 0;
      card.due = today + intervals[card.stage];
    } else {
      addCard(state, i, today);
      if (mark < 2) {
        state.cards[i].stage = 0;
        state.cards[i].due = Math.min(state.cards[i].due, today + 1);
      }
    }
  }
  function cards(state) {
    return Object.keys(state.cards).map(Number).sort((a,b) => state.cards[a].due - state.cards[b].due || a - b);
  }
  function due(state, today = day()) {
    return cards(state).filter(i => state.cards[i].due <= today);
  }
  function recommend(profile, g, state, total, today = day()) {
    if (state.work) return { i: state.work.i, reason: "Tiếp tục từ bước em đang luyện." };
    const recent = new Map();
    for (const e of state.log) if (e.kind === "use" || (e.kind === "transfer" && e.mark === 2)) recent.set(e.i,e);
    const checksDue = new Set(pending(state));
    const review = [...recent.values()].filter(e => e.mark < 2 && e.day < today && !checksDue.has(e.i))
      .sort((a,b) => a.day - b.day)[0];
    if (review) return { i: review.i, reason: "Lần trước em cần hỗ trợ khi đổi tình huống. Hôm nay thử lại nhé." };
    const start = profile.cursor[1];
    const order = Array.from({length: total}, (_, n) => (start+n) % total);
    const latest = i => profile.history[g+"-"+i]?.at(-1);
    const weak = order.find(i => !recent.has(i) && (latest(i)?.rating === "again" || latest(i)?.attempts > 1));
    if (weak != null) return { i: weak, reason: "Bài em đã chọn luyện thêm hoặc cần thử lại ở phần nghe." };
    const next = order.find(i => !recent.has(i) && !latest(i)) ?? order.find(i => !recent.has(i));
    if (next != null) return { i: next, reason: "Luyện chủ đề tiếp theo theo tiến trình của em." };
    const oldest = [...recent.values()].sort((a,b) => a.day - b.day)[0];
    return { i: oldest.i, reason: "Em đã thử đủ các chủ đề. Ôn lại bài lâu nhất nhé." };
  }
  function advice(issue,grade) {
    if (grade < 3) return ({
      meaning:"Đọc một từ, cho con chọn giữa hai tranh rồi đổi chỗ tranh và thử lại.",
      reason:"Cùng con làm động tác hoặc xếp hai đồ vật theo lời nghe, rồi để con nói lại.",
      words:"Chỉ một hình quen thuộc, chờ con gọi tên rồi đổi sang hình khác.",
      grammar:"Nói một mẫu thật ngắn. Cùng con đổi tên đồ vật hoặc người trong mẫu.",
      fluency:"Cùng con nói chậm một lần, rồi mời con tự nói một từ hoặc một cụm ngắn.",
    })[issue] || "Đổi một bức tranh và mời con nói lại.";
    if (grade >= 8 && issue === "reason")
      return "Mời em chỉ ra chi tiết làm căn cứ, rồi hỏi có cách giải thích nào khác cũng phù hợp không.";
    return ({
      meaning:"Cho em nghe lại một cụm rồi hỏi cụm đó thay đổi ý câu thế nào.",
      reason:"Để em ghép hai chi tiết bằng tiếng Việt, vẽ hoặc chỉ lên đồng hồ trước khi nói tiếng Anh.",
      words:"Mời em giải thích một cụm trong sổ tay rồi đổi một từ và hỏi nghĩa thay đổi thế nào.",
      grammar:"Cùng em tìm chủ ngữ và động từ trong câu mẫu. Đổi người nói rồi thử nói lại.",
      fluency:"Cho em nghe một cụm đầu, che mẫu và đợi em nối tiếp bằng lời của mình.",
    })[issue] || "Đổi một chi tiết nhỏ rồi mời em trả lời mà không nhìn mẫu.";
  }
  function report(state, today = day()) {
    const period = state.log.filter(e => e.day <= today && e.day > today - 7);
    const week = period.filter(e => e.kind !== "device");
    const before = state.log.filter(e => e.kind !== "device" && e.day <= today - 7 && e.day > today - 14);
    const count = rows => ({ total: rows.length, solo: rows.filter(e => e.mark === 2).length });
    const stats = kinds.map(kind => ({
      kind, ...count(week.filter(e => e.kind === kind && !e.repeat)), previous: count(before.filter(e => e.kind === kind && !e.repeat))
    }));
    const needs = {};
    for (const e of week.slice().reverse()) {
      if (e.issue && e.mark < 2 && !e.repeat) needs[e.issue] = (needs[e.issue] || 0) + 1;
    }
    const focus = Object.keys(needs).sort((a,b) => needs[b] - needs[a])[0];
    const spoken = week.filter(e => ["talk","use","ask","verify","transfer","extra"].includes(e.kind));
    const fresh = spoken.filter(e => e.kind === "transfer" && !e.repeat);
    const sources = rows => ({
      ai:rows.filter(e => e.ai).length, adult:rows.filter(e => e.adult).length,
      self:rows.filter(e => !e.ai && !e.adult).length,
    });
    return { stats, focus, needs, devices:period.length-week.length, repeated:week.filter(e=>e.repeat).length,
      sources:sources(spoken), checks:sources(fresh), soloChecks:sources(fresh.filter(e=>e.mark===2)),
      last:week.at(-1)?.i, focusLesson:focus && week.findLast(e=>!e.repeat && e.issue === focus)?.i,
      aids:[1,2,3].map(n=>spoken.filter(e=>e.aid===n).length),
      days: new Set(week.map(e => e.day)).size,
      topics: [...new Set(week.map(e => e.i).reverse())], ai: week.filter(e => e.ai).length };
  }
  // Subsequence alignment respects word order and repeated words. It cannot assess phonemes.
  function wordCheck(target, heard) {
    const words = s => s.toLowerCase().replace(/[’']/g, "").match(/[a-z0-9]+/g) || [];
    const expected = words(target), spoken = words(heard).slice(0, 160);
    const scores = Array.from({length:expected.length+1}, () => new Uint16Array(spoken.length+1));
    for (let i=1;i<=expected.length;i++) for (let j=1;j<=spoken.length;j++)
      scores[i][j] = expected[i-1] === spoken[j-1] ? 1 + scores[i-1][j-1] : Math.max(scores[i-1][j],scores[i][j-1]);
    const missing = [];
    let i=expected.length, j=spoken.length;
    while (i) {
      if (j && expected[i-1] === spoken[j-1]) { i--; j--; }
      else if (j && scores[i][j-1] > scores[i-1][j]) j--;
      else missing.unshift(expected[--i]);
    }
    return missing;
  }
  return { enabled, empty, day, level, support, diagnostic, addCard, record, due, cards, recommend, report, advice, wordCheck,
    checks, pending, checkpoint, beginCheck, device };
})();
if (typeof module !== "undefined" && module.exports) module.exports = TutorPlan;
