"use strict";

// Stored per learner and grade. A mark of 2 means independent, 1 supported, 0 needs practice.
// Calendar days are local to the learner, so tomorrow stays tomorrow across DST boundaries.
const TutorPlan = (() => {
  const intervals = [1, 3, 7, 14];
  const kinds = ["listen", "talk", "use", "recall", "voice"];
  const enabled = grade => Number.isInteger(grade) && grade >= 4 && grade <= 7;
  const empty = () => ({ base: [], cards: {}, log: [] });
  function day(date = new Date()) {
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  }
  function level(state) {
    const marks = state.log.filter(e => e.kind !== "voice").slice(-6).map(e => e.mark);
    if (marks.length < 2 && state.base.length < 5) return 1;
    // Each recent activity has twice the weight of an initial observation.
    const sample = state.base.concat(marks,marks);
    const mean = sample.reduce((sum, n) => sum + n, 0) / sample.length;
    return mean < 1 ? 0 : mean >= 1.65 ? 2 : 1;
  }
  // Repeat each skill with a more accessible or more demanding listening text.
  function diagnostic(g, base) {
    const n = base.length;
    const grade = n === 2 || n === 3 ? g + (base[n-2] === 2 ? 1 : -1) : g;
    return { grade, i: [0, 4, 10, 18, 1][n], kind: ["listen", "words", "listen", "words", "talk"][n] };
  }
  function addCard(state, i, today = day()) {
    state.cards[i] ??= { stage: 0, due: today + 1 };
  }
  function record(state, i, kind, mark, issue = "", ai = false, today = day()) {
    state.log.push({ day: today, i, kind, mark, issue, ai });
    if (state.log.length > 2000) state.log.shift();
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
    for (const e of state.log) if (e.kind === "use") recent.set(e.i, e);
    const review = [...recent.values()].filter(e => e.mark < 2 && e.day < today)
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
  function report(state, today = day()) {
    const week = state.log.filter(e => e.day <= today && e.day > today - 7);
    const before = state.log.filter(e => e.day <= today - 7 && e.day > today - 14);
    const count = rows => ({ total: rows.length, solo: rows.filter(e => e.mark === 2).length });
    const stats = kinds.map(kind => ({
      kind, ...count(week.filter(e => e.kind === kind)), previous: count(before.filter(e => e.kind === kind))
    }));
    const needs = {};
    for (const e of week) {
      if (e.issue && e.mark < 2) needs[e.issue] = (needs[e.issue] || 0) + 1;
    }
    const focus = Object.keys(needs).sort((a,b) => needs[b] - needs[a])[0];
    return { stats, focus, needs, days: new Set(week.map(e => e.day)).size,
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
  return { enabled, empty, day, level, diagnostic, addCard, record, due, cards, recommend, report, wordCheck };
})();
if (typeof module !== "undefined" && module.exports) module.exports = TutorPlan;
