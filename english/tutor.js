"use strict";

const EnglishTutor = (() => {
  const plan = TutorPlan;
  const modes = ["Hỗ trợ từng bước", "Luyện vừa sức", "Tự thử thách"];
  const skills = {listen:"Nghe hiểu", talk:"Trả lời", use:"Vận dụng", ask:"Đặt câu hỏi", verify:"Kiểm tra lời Cú",
    transfer:"Tình huống mới sau 48 giờ", recall:"Nhớ cụm từ", voice:"Nói theo mẫu", extra:"Nói thêm",
    dialogue:"Hội thoại dài", question:"Hỏi trong hội thoại", mission:"Nhiệm vụ thực tế"};
  const issues = {hearing:"nghe từng cụm", meaning:"hiểu ý", reason:"ghép các dữ kiện", words:"dùng từ", grammar:"ngữ pháp", fluency:"diễn đạt thành câu"};
  const steps = {listen:"Nghe", phrase:"Tập nói", talk:"Hội thoại", use:"Vận dụng"};
  const mascot = `<svg class="t-friend" aria-hidden="true" viewBox="0 0 112 112">
    <circle cx="56" cy="56" r="55" fill="#ffdc9b"/>
    <path d="M20 44C20 5 92 5 92 44" fill="none" stroke="#153f3a" stroke-width="7"/>
    <path d="M19 75V30Q19 20 40 36Q56 30 72 36Q93 20 93 30V75C93 111 19 111 19 75" fill="#167568"/>
    <path d="M27 59Q27 33 56 47Q85 33 85 59V77C83 105 29 105 27 77" fill="#fffaf0"/>
    <path d="M40 61Q44 53 48 61M64 61Q68 53 72 61" fill="none" stroke="#143e36" stroke-linecap="round" stroke-width="4"/>
    <path d="M49 67Q56 63 63 67L56 76Z" fill="#e18138"/>
    <path d="M94 65Q96 84 69 85" fill="none" stroke="#173f3d" stroke-width="4"/>
    <g fill="#163f3d"><rect x="8" y="43" width="16" height="30" rx="8"/><rect x="88" y="43" width="16" height="30" rx="8"/><rect x="62" y="81" width="14" height="8" rx="4"/></g>
    <path d="M15 51V64M97 51V64" stroke="#6ac9aa" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  let grade, mic, request, voiceMode = false, metrics;
  function endRun() {
    metrics?.close();
    metrics=undefined;
  }
  function begin(i,flow,resumed) {
    endRun();
    metrics=window.EnglishAnalytics?.begin(profile.id,grade,i,flow,resumed);
  }
  const young = () => grade < 3;
  const current = () => profile.tutor?.[grade] || plan.empty();
  const lessonTitle = i => esc(lessons[grade][i][0]);
  const recommend = () => plan.recommend(profile, grade, current(), lessons[grade].length);
  const support = kind => plan.support(current(),kind);
  const rate = (kind = "listen") => (young() ? [0.65,0.74,0.84] : [0.7,0.84,0.95])[support(kind).level];
  const appointment = due => new Date(due).toLocaleString("vi-VN",{
    day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"
  });
  const button = (id, label, primary = false) =>
    `<button type="button" id="${id}"${primary ? ' class="primary"' : ''}>${label}</button>`;
  const sound = (text,label = "Nghe",speed = rate(),lang = "en-US") =>
    `<button type="button" data-say="${esc(text)}" data-rate="${speed}" data-lang="${lang}">${icon("hear")}${label}</button>`;
  const readTask = (task,label = "Nghe hướng dẫn") => young() ? sound(task,label,0.87,"vi-VN") : "";
  function optionalMic() {
    const panel = '<div id="tMic"></div>';
    return young() ? '<details id="tTools"><summary>Cùng người lớn · Thu thử</summary>'+panel+'</details>' : panel;
  }
  function attachMic(target,input) {
    const session = mountTutorMic($("tMic"),target,input,input ? () => voiceMode : undefined,undefined,metrics?.current);
    mic = session;
    const tools = $("tTools");
    if (tools) tools.ontoggle = () => {
      // A recording or pending microphone request must never be left hidden.
      if (!tools.open) session.pause();
    };
  }
  const on = (id, fn) => {
    if ($(id)) $(id).onclick = e => perform(fn, e.currentTarget);
  };
  function pause() {
    mic?.pause();
    request?.abort();
  }
  function leave() {
    request?.abort();
    request = null;
    mic?.dispose();
    mic = null;
    stopSpeech();
  }
  async function save(edit) {
    const point=metrics?.current;
    let added;
    await change(p => {
      p.tutor ??= {};
      const state = p.tutor[grade] ??= plan.empty();
      // Compare the tail, not the length. The local log rolls over at 2,000.
      const previous=state.log.at(-1);
      edit(state);
      if (point && previous!==state.log.at(-1)) added=state.log.at(-1);
    });
    if (added) point.record(added);
  }
  function invite(g) {
    const state = profile.tutor?.[g] || plan.empty();
    const count = plan.due(state).length, checks = plan.pending(state).length;
    const card = document.createElement("section");
    card.className = "t-invite";
    card.innerHTML = `${mascot}<div><h2>Gia sư tiếng Anh 1 kèm 1</h2>
      <p>${checks ? "Có " + checks + " bài đến hẹn. Em thử trước khi ôn nhé." :
        state.role ? "Cú đang đợi em tiếp tục đổi vai ở bài " + (state.role.i+1) + "." :
        state.work ? "Tiếp tục buổi học riêng của em." : count ? "Hôm nay em có " + count + " cụm từ đến lịch ôn." :
        g < 3 ? "Con nghe, chọn tranh rồi tập nói với Cú nhé." :
        "Em trả lời, đặt câu hỏi và thử một tình huống mới cùng Cú."}</p></div>
      ${button("openTutor","Học cùng gia sư →")}`;
    $("app").prepend(card);
    on("openTutor", () => open(g));
  }
  function open(g,skill) {
    clearMedia();
    voiceMode = false;
    grade = g;
    screen = "tutor";
    if (skill) report(skill);
    else today();
  }
  function page(tab, title, html) {
    leave();
    clearNotice();
    const tabs = [
      ["today","Hôm nay",today], ["talk","Giao tiếp",() => choose("talk")],
      ["voice","Phát âm",() => choose("voice")], ["missions","Nhiệm vụ",missions], ["book","Sổ tay",book], ["report","Tiến bộ",report],
    ];
    $("app").innerHTML = `<div class="tutor${young() ? " t-young" : ""}">
      <div class="row spread"><button id="back" class="subtle">← Trang học</button><span class="tag">Gia sư 1 kèm 1 · ${gradeName(grade)}</span></div>
      <nav aria-label="Góc gia sư" class="t-tabs">${tabs.map(([key,label]) =>
        `<button data-tab="${key}" ${tab === key ? 'aria-current="page"' : ''}>${label}</button>`).join("")}</nav>
      <section class="card t-panel"><h1 id="tTitle">${title}</h1>${html}
      <p class="note" role="status" id="tNotice"></p></section></div>`;
    const root = document.querySelector(".tutor");
    for (const [key,,show] of tabs) {
      const b = root.querySelector('[data-tab="'+key+'"]');
      b.onclick = () => perform(show,b);
    }
    root.onclick = e => {
      const b = e.target.closest("[data-say]");
      if (!b) return;
      if (mic?.playing()) {
        $("tNotice").textContent = "Em dừng thu trước khi nghe nhé.";
        return;
      }
      mic?.silence();
      $("tNotice").textContent = "";
      const script = root.querySelector("[data-transcript]");
      const listening = b.dataset.lang === "en-US" && script?.querySelector("p").textContent === b.dataset.say;
      say(b.dataset.say,b.dataset.lang,Number(b.dataset.rate),() => {
        if (!root.isConnected) return;
        $("tNotice").textContent = young() ? "Chưa phát được tiếng. Con nhờ người lớn đọc cùng nhé." :
          "Chưa phát được giọng đọc. Em có thể đọc lời trên màn hình.";
        if (listening) {
          script.dataset.failed = "true";
          script.open = true;
          script.dispatchEvent(new Event("unavailable"));
        }
      },() => {
        if (listening && root.isConnected) script.dataset.played = "true";
      });
    };
    window.scrollTo(0,0);
    moveFocus("tTitle");
  }
  function coachPanel(visibleButton = true) {
    return (visibleButton ? button("tLost","Cú ơi, con chưa hiểu") : "")+
      '<div class="t-guide" id="tCoach" hidden tabindex="-1" aria-live="polite"></div>';
  }
  function coach(i,kind,turn,record,close,begin) {
    const memory = plan.memories(current()).find(item=>item.i === i && item.solo == null);
    const history = begin?.issue || memory?.issue || support(kind).issue;
    return TutorCoach.mount({grade,i,kind,turn,history,button,sound,orderChoices,readTask,on,record,begin,point:metrics?.current,
      passed:issue=>save(st=>{
        if (kind !== "listen" || !st.work?.read) plan.checked(st,i,issue);
      }),
      close:close || (()=>$("tLost").focus())});
  }
  function revisit(item) {
    const i = item.i;
    begin(i,"coach");
    metrics?.step("coach");
    page("today",lessonTitle(i),`<p>Ôn riêng · ${item.label}. Phần này giữ nguyên buổi học và lịch hẹn của em.</p>
      ${coachPanel(false)}${button("tLeaveCoach","Về Hôm nay")}`);
    on("tLeaveCoach",today);
    return coach(i,"talk",TutorGuides.turn(grade,i,"talk"),()=>{},today,item);
  }
  const missionRows = () => TutorMissions.list(profile,grade,current());
  function missionInvite(item) {
    if (!item || item.done && !item.ongoing) return "";
    return `<div class="t-appointment"><div class="t-kicker">Nhiệm vụ ${item.id+1} · Bài ${item.id*4+1}–${item.id*4+4}</div>
      <h2>${esc(item.title)}</h2><p>${esc(item.goal)}</p>
      ${button("tmRecommended",item.ongoing ? "Tiếp tục lượt "+(item.progress+1)+" / 5" : "Thử nhiệm vụ thực tế")}</div>`;
  }
  function missions() {
    endRun();
    const list=missionRows(), pick=TutorMissions.recommend(list);
    const done=list.filter(m=>m.done).length;
    page("missions","Nhiệm vụ thực tế",`
      <p><b>${done} / 6 đã hoàn thành</b> · Mỗi nhiệm vụ nối 4 bài và có 1 thử thách cuối. ${young() ? "Con" : "Em"} có thể thử bất kỳ lúc nào.</p>
      <div class="tm-list">${list.map(m=>`<article ${pick===m ? 'class="tm-pick"' : ""}>
        <div class="t-kicker">${String(m.id+1).padStart(2,"0")} · Bài ${m.id*4+1}–${m.id*4+4}</div>
        <h2>${esc(m.title)}</h2>
        <p>${esc(m.goal)}</p>
        <p class="small"><strong>${m.ongoing ? "Đang làm · Lượt "+(m.progress+1)+" / 5" :
          m.done ? "Đã hoàn thành · Tự làm "+m.done.marks.filter(v=>v===2).length+"/5" :
          m.ready ? "Đã luyện đủ 4 bài" : "Đã luyện "+m.trained.filter(Boolean).length+"/4 bài"}</strong></p>
        <div class="t-row">${button("tmPlay"+m.id,m.ongoing ? "Tiếp tục" : m.done ? "Luyện lại" : "Vào nhiệm vụ",m===pick)}
          ${readTask(m.title+". "+m.goal,"Nghe đề")}</div>
        <details><summary>4 bài liên quan</summary>
          ${m.trained.map((ok,n)=>{
            const i=4*m.id+n;
            return `<button class="tm-lesson" id="tmLesson${i}">${ok ? "✓ " : ""}${i+1}. ${lessonTitle(i)} →</button>`;
          }).join("")}
        </details>
        ${m.done ? `<details><summary>Cùng gia đình sau buổi học</summary><p>${esc(m.home)}</p>${readTask(m.home)}</details>` : ""}
      </article>`).join("")}</div>`);
    list.forEach(m=>{
      on("tmPlay"+m.id,()=>mission(m.id));
      m.trained.forEach((_,n)=>on("tmLesson"+(m.id*4+n),()=>choose("talk",m.id*4+n)));
    });
  }
  function mission(id) {
    const m=TutorMissions.get(grade,id);
    const draft=current().missions?.[id];
    begin(id*4,"mission",!!(draft?.marks.length || draft?.aid));
    page("missions",esc(m.title),`<p>${esc(m.goal)}</p>${readTask(m.goal,"Nghe nhiệm vụ")}<div id="tConversation"></div>`);
    function done(summary) {
      const count = mark=>summary.marks.filter(v=>v===mark).length;
      const weakest=summary.marks.indexOf(Math.min(...summary.marks));
      page("missions","Hoàn thành nhiệm vụ!",`
        <div class="t-welcome">${mascot}<div><h2>${esc(m.title)}</h2>
          <p>Tự làm ${count(2)} · Có gợi ý ${count(1)} · Cần luyện ${count(0)}</p></div></div>
        <ol class="tm-result">${summary.marks.map((mark,j)=>`<li>
          <strong>${j===4 ? "Thử thách cuối" : "Bài "+(id*4+j+1)} · ${["Cần luyện","Có gợi ý","Tự làm"][mark]}</strong><br>
          ${esc(m.steps[j][2])}</li>`).join("")}</ol>
        <div class="t-bubble"><h2>Cùng gia đình</h2><p>${esc(m.home)}</p>${readTask(m.home)}</div>
        <div class="t-row">${button("tmBack","Xem 6 nhiệm vụ",true)}
          ${count(2)<5 ? button("tmPractise","Luyện thêm bài "+(TutorMissions.lesson(id,weakest)+1)) : ""}
          ${button("tmStats","Xem tiến bộ")}</div>`);
      on("tmBack",missions);
      on("tmPractise",()=>choose("talk",TutorMissions.lesson(id,weakest)));
      on("tmStats",report);
    }
    mic=mountTutorConversation({grade,i:id,mission:true,metrics,current,save,button,readTask,sound,progress,
      coachPanel,coach,on,done,back:missions});
  }
  function today(deferred = []) {
    endRun();
    const s = current(), due = plan.due(s), {i,reason} = recommend();
    const ready = s.base.length === 5;
    const focus = plan.revisit(s);
    const recommendedMission=TutorMissions.recommend(missionRows());
    const recentWin = plan.memories(s).filter(m=>m.solo != null).sort((a,b)=>b.solo-a.solo)[0];
    const pending = plan.pending(s).filter(i => !deferred.includes(i)), next = pending[0];
    const checks = plan.checks(s), check = checks[next];
    const later = Object.values(checks).map(c=>c.due).filter(d=>d>Date.now()).sort((a,b)=>a-b)[0];
    const primary = !check && !s.role && (s.work || ready);
    const startLabel = s.work ? "Tiếp tục · " + steps[s.work.step] : due.length ? "Ôn rồi học tiếp" : "Bắt đầu buổi học";
    page("today","Hôm nay em muốn luyện gì?",`
      ${check ? `<div id="tDue" class="t-appointment">
        <div class="t-kicker">Đến hẹn sau 48 giờ · ${pending.length} bài</div>
        <h2>Bài ${next+1} · ${lessonTitle(next)}</h2>
        <p>${check.opened ? "Em đang làm dở. Cùng thử tiếp nhé." : check.round >= 2 ?
          "Luyện lại một tình huống đã gặp." : "Trước khi ôn, thử nói trong một tình huống em chưa gặp nhé."}</p>
        <div class="t-row">${button("tChallenge",check.opened ? "Làm tiếp" : "Thử ngay",true)}
          ${button("tLater","Để sau")}</div></div>` : ""}
      ${s.role ? `<div class="t-quote"><strong>Đổi vai cùng Cú · Bài ${s.role.i+1}</strong>
        <p>${lessonTitle(s.role.i)}</p>${button("tResumeRole",s.role.step === "ask" ? "Tiếp tục đặt câu hỏi" : "Kiểm tra lời Cú",!check)}</div>` : ""}
      ${focus ? `<div class="tc-memory">
        <div class="t-kicker">Cú nhớ lần trước · Bài ${focus.i+1}</div>
        <h2>${lessonTitle(focus.i)}</h2>
        <p>${young() ? "Con" : "Em"} đã cần giúp về ${focus.label}${focus.days > 1 ? " trong "+focus.days+" ngày" : ""}. Cùng thử một câu khác nhé.</p>
        ${button("tRevisit","Ôn riêng với Cú")}</div>` :
        recentWin ? `<p class="tc-memory">Bài ${recentWin.i+1} · ${lessonTitle(recentWin.i)}. Sau lần cần giúp về ${recentWin.label}, em đã tự làm được lượt ${skills[recentWin.kind].toLowerCase()}.</p>` : ""}
      <div class="t-welcome">${mascot}<div>
        <strong>${ready ? "Cách học của em" : "Làm quen trong 5 lượt"}</strong>
        <p>${ready ? "Nghe hiểu · "+modes[support("listen").level]+"<br>Trả lời · "+modes[support("talk").level] :
          "Nghe, chọn nghĩa và thử nói để Cú biết khi nào em cần giúp. Em cũng có thể vào bài ngay."}</p>
        ${ready ? button("tStats","Xem từng kỹ năng") : button("tBase",s.base.length ? "Tiếp tục làm quen · "+(s.base.length+1)+"/5" : "Làm quen với gia sư",!primary && !check && !s.role)}
      </div></div>
      <div class="t-section"><div class="t-kicker">Buổi học của em · Bài ${i+1}</div>
      <h2>${lessonTitle(i)}</h2><p>${reason}</p>
      <ol class="t-path">${Object.entries(steps).map(([key,label]) => `<li ${s.work?.step === key ? 'aria-current="step"' : ''}>${label}</li>`).join("")}</ol>
      <div class="t-row">${button("tStart",startLabel,primary)}${button("tBook","Sổ tay · "+due.length+" cần ôn")}</div></div>
      ${missionInvite(recommendedMission)}
      ${later ? `<p class="t-kicker">Hẹn thử tình huống tiếp theo vào ${appointment(later)}.</p>` : ""}
      <p class="small muted">${young() ? "Con có thể học bằng cách nghe, chỉ tranh và nói. Khi cần thu âm hoặc gõ, con nhờ người lớn nhé." :
        "Bài chính vẫn ở chỗ cũ. Em có thể nói trực tiếp hoặc gõ. Cú chỉ gửi chữ khi em chọn gửi cho AI."}</p>`);
    on("tmRecommended",()=>mission(recommendedMission.id));
    on("tRevisit",() => revisit(focus));
    on("tChallenge",() => beginTransfer(next));
    on("tLater",() => {
      if (pending.length > 1) {
        today([...deferred,next]);
        $("tNotice").textContent = "Cú giữ lịch bài " + (next+1) + " cho em. Em có thể thử bài khác trước.";
        return;
      }
      $("tDue").innerHTML = "<p>Cú giữ lịch cho em. Mở lại Hôm nay khi em sẵn sàng.</p>";
      ($("tResumeRole") || $("tStart")).focus();
    });
    on("tResumeRole",() => beginRole(s.role.i));
    on("tBase",diagnostic);
    on("tStats",report);
    on("tStart",() => due.length && !s.work ? review(due.slice(0,3),true) : start());
    on("tBook",book);
  }
  function progress(n,max) {
    return `<div class="t-kicker">Lượt ${n} / ${max}</div><progress aria-label="Tiến độ" value="${n}" max="${max}"></progress>`;
  }
  function orderChoices(labels,art,lang = "vi-VN") {
    const order = labels.map((_,i) => i);
    for (let j=order.length-1;j>0;j--) {
      const at = Math.floor(Math.random()*(j+1));
      [order[j],order[at]] = [order[at],order[j]];
    }
    // Read in displayed order. The spoken number must follow its picture after shuffling.
    const numbered = young();
    const pictures = numbered && art?.every(Boolean);
    const read = numbered ? sound(order.map((n,j)=>(j+1)+". "+labels[n]).join(". "),
      "Nghe các lựa chọn",lang === "vi-VN" ? 0.84 : 0.73,lang) : "";
    const tiles = order.map((n,j)=>`<button type="button" data-pick="${n}">
      ${numbered ? '<span class="t-number">'+(j+1)+'</span>' : ""}
      ${pictures ? pictos({art:art[n]}) : ""}
      <span lang="${lang === "en-US" ? "en" : "vi"}">${esc(labels[n])}</span>
    </button>`);
    return read+`<div class="t-choices${pictures ? " t-pictures" : ""}">${tiles.join("")}</div>`;
  }
  function transcript(text) {
    return `<details data-transcript><summary>Đọc lời nghe</summary><p lang="en">${esc(text)}</p></details>`;
  }
  function diagnostic(continuing=false) {
    const s = current(), n = s.base.length;
    if (n === 5) return baseline();
    const test = plan.diagnostic(grade,s.base);
    if (!continuing) begin(test.i,"diagnostic",n>0);
    const point=metrics?.step(test.kind,n+1,test.i,test.grade);
    const a = activity(test.grade,test.i);
    const talk = test.kind === "talk", words = test.kind === "words";
    const labels = words ? [a.clue[1],a.contrast[1]] : a.options.map(o => o.label);
    const prompt = words ? a.clue[0] : a.audio;
    const task = talk ? a.translation || a.speak : words ? "Chọn nghĩa phù hợp nhất." : a.question;
    let helped = false;
    page("today",talk ? "Thử nói một lượt" : words ? "Cụm này có nghĩa gì?" : "Nghe và chọn",`
      ${progress(n+1,5)}
      <p>${esc(task)}</p>
      <div class="t-row">${sound(prompt,"Nghe tiếng Anh",young() ? 0.76 : 0.86)}${sound(prompt,"Nghe chậm",0.68)}${readTask(task)}</div>
      ${words || talk ? `<p class="t-quote" lang="en">${esc(prompt)}</p>` :
        transcript(prompt) + button("baseRead",young() ? "Nhờ người lớn đọc" : "Em không nghe được · Học bằng chữ") +
        '<p id="tReadNote" class="small muted" hidden>Lượt này không tính vào kết quả nghe.</p>'}
      ${talk ? `<p>${esc(a.englishPrompt ? a.speak : young() ? "Con thử nói với Cú nhé." : "Em thử nói bằng tiếng Anh nhé.")}</p>
        ${optionalMic()}
        <details id="baseHelp"><summary>Xem một câu mẫu</summary><p lang="en">${esc(a.model)}</p>${sound(a.model)}</details>
        <p>${young() ? "Con thấy thế nào?" : "Em tự thấy thế nào?"}</p><div class="t-row">${button("baseSolo",young() ? "Con tự nói được" : "Em tự nói được",true)}
        ${button("baseSome",young() ? "Con cần gợi ý" : "Em cần gợi ý")}${button("baseMore",young() ? "Con chưa nói được" : "Em chưa nói được")}</div>` :
        orderChoices(labels,words ? null : a.options.map(o=>o.art),words ? "vi-VN" : "en-US") + '<div role="status" id="tResult"></div>'}`);
    const help = $("baseHelp") || document.querySelector("[data-transcript]");
    if (help) help.ontoggle = () => {
      if (!help.open) return;
      helped = true;
      if (!help.dataset.failed) point?.help(talk ? "model" : "clue");
    };
    if (test.kind === "listen") {
      function readInstead() {
        stopSpeech();
        help.dataset.failed = "true";
        help.open = true;
        $("baseRead").hidden = true;
        $("tReadNote").hidden = false;
      }
      help.addEventListener("unavailable",readInstead);
      on("baseRead",readInstead);
    }
    async function submit(mark, choice) {
      if (current().base.length !== n) return;
      stopSpeech();
      if (mark === 2 && (helped || help?.open || (test.kind === "listen" && !help.dataset.played))) mark = 1;
      await save(st => {
        const failed = test.kind === "listen" && help.dataset.failed;
        if (failed) plan.device(st,test.i,"listen");
        st.base.push(failed ? null : mark);
      });
      if (test.kind==="listen" && (!help.dataset.played || help.dataset.failed)) point?.result("unheard","choice");
      else point?.mark(mark,talk ? "self" : "choice");
      if (talk) {
        point?.finish();
        return baseline();
      }
      const target = $("tResult");
      if ($("baseRead")) $("baseRead").hidden = true;
      for (const b of document.querySelectorAll("[data-pick]")) {
        b.disabled = true;
        if (+b.dataset.pick === choice) b.setAttribute("aria-pressed","true");
      }
      target.innerHTML = `<div class="t-bubble"><b>${mark ? "Đúng rồi!" : "Cùng xem lại nhé."}</b>
        <p>${esc(!mark && !words ? a.options[choice].hint : "")}</p>
        <p><span lang="en">${esc(a.clue[0])}</span> · ${esc(a.clue[1])}</p>
        ${!words && !mark ? "<p>Đáp án đúng là <b>"+esc(labels[0])+"</b>.</p>" : ""}
        <div class="t-row">${sound(a.clue[0],"Nghe lại",0.68)}${readTask(a.clue[1],"Nghe nghĩa")}${button("baseNext","Tiếp tục →",true)}</div></div>`;
      on("baseNext",()=>diagnostic(true));
      $("baseNext").focus();
    }
    if (talk) {
      attachMic();
      on("baseSolo",() => submit(2));
      on("baseSome",() => submit(1));
      on("baseMore",() => submit(0));
    }
    for (const b of document.querySelectorAll("[data-pick]")) {
      b.onclick = () => perform(() => submit(+b.dataset.pick === 0 ? 2 : 0,+b.dataset.pick),b);
    }
  }
  function initialSummary(s) {
    if (s.base.length < 5) return "Chưa hoàn thành 5 lượt làm quen.";
    const [a,b,c,d,e] = s.base;
    const pair = (m,n) => {
      const valid = [m,n].filter(v=>v != null);
      return valid.length ? valid.filter(v=>v === 2).length+"/"+valid.length+" tự làm" : "Chưa nghe được trên thiết bị";
    };
    return `Nghe · ${pair(a,c)}<br>Từ vựng · ${pair(b,d)}<br>Nói · ${["cần tập thêm","cần gợi ý","tự nói được"][e]} (tự đánh giá)`;
  }
  function baseline() {
    const s = current();
    page("today","Cách học dành cho em",`<div class="t-welcome">${mascot}
      <div><h2>Kết quả làm quen</h2><p>${initialSummary(s)}</p></div></div>
      <p>Nghe hiểu · ${modes[support("listen").level]}<br>Trả lời · ${modes[support("talk").level]}</p>
      <p class="small muted">Cú điều chỉnh riêng từng kỹ năng khi em thử các bài khác nhau. Lượt bị lỗi âm thanh được để riêng.</p>
      ${button("afterBase","Xem bài được đề xuất →",true)}`);
    on("afterBase",today);
  }

  async function start() {
    const resumed=!!current().work;
    if (!resumed) {
      const {i} = recommend();
      await save(s => { s.work = { i, step:"listen", help:false, miss:0 }; });
    }
    const {i,step} = current().work;
    begin(i,"daily",resumed);
    if (step === "listen") listenStep(i);
    else if (step === "phrase") voice(i,true);
    else chat(i,step,true);
  }
  function track(step) {
    const n = Object.keys(steps).indexOf(step);
    return `<div class="t-kicker">Bước ${n+1} / 4 · ${steps[step]}</div>`;
  }
  function listeningTask(a) {
    return `<h2>${esc(a.question)}</h2>
      <div class="t-row">${sound(a.audio,"Nghe",rate())}${sound(a.audio,"Nghe chậm",0.65)}${readTask(a.question)}</div>
      ${transcript(a.audio)}
      <p id="tReadNote" class="small muted" hidden>Em đọc để học tiếp. Cú sẽ bỏ qua kết quả nghe của lượt bị lỗi thiết bị này.</p>
      ${orderChoices(a.options.map(o=>o.label),a.options.map(o=>o.art),"en-US")}`;
  }
  function listenStep(i) {
    const point=metrics?.step("listen");
    const a = activity(grade,i), w = current().work;
    page("today",lessonTitle(i),`${track("listen")}${listeningTask(a)}
      <details id="tDevice"><summary>Em không nghe được</summary>
        ${button("tRead","Đọc để học tiếp")} ${button("tDefer","Thử nghe lúc khác")}</details>
      <div id="tResult" role="status"></div>${coachPanel()}`);
    coach(i,"listen",TutorGuides.turn(grade,i,"talk"),(n,issue)=>save(st=>{
      st.work.help = true;
      st.work.issue = issue;
      st.work.aid = Math.max(st.work.aid || 0,n);
      if (!st.work.read) plan.noteHelp(st,i,"listen",issue);
    }));
    const text = document.querySelector("[data-transcript]");
    function showText() {
      text.open = true;
      $("tReadNote").hidden = false;
      $("tDevice").hidden = true;
    }
    async function fallback() {
      if (!current().work?.read) await save(s => {
        plan.device(s,i,"listen");
        s.work.read = s.work.help = true;
      });
      showText();
    }
    if (w.read) showText();
    text.addEventListener("unavailable",()=>perform(fallback,text));
    on("tRead",fallback);
    on("tDefer",async () => {
      await save(s => plan.device(s,i,"listen"));
      today();
    });
    text.ontoggle = () => {
      if (text.open && !current().work?.read) point?.help("clue");
      if (text.open && !current().work?.help) perform(() => save(s => {
        if (s.work?.step === "listen") s.work.help = true;
      }),text);
    };
    const choices = [...document.querySelectorAll("[data-pick]")];
    function retry(n) {
      for (const b of choices) b.setAttribute("aria-pressed",String(+b.dataset.pick === n));
      $("tResult").innerHTML = `<div class="t-bubble"><b>Thử lại nhé</b><p>${esc(a.options[n].hint)}</p>
        <p><span lang="en">${esc(a.clue[0])}</span> · ${esc(a.clue[1])}</p>${sound(a.clue[0],"Nghe manh mối",0.68)} ${readTask(a.options[n].hint,"Nghe gợi ý")}</div>`;
      $("tResult").scrollIntoView({block:"nearest"});
    }
    if (w.miss) retry(w.miss);
    for (const b of choices) b.onclick = () => perform(async () => {
      if (current().work?.step !== "listen") return;
      const reading=!!current().work.read;
      stopSpeech();
      const n = +b.dataset.pick;
      await save(s => {
        if (n) { s.work.miss = n; s.work.help = true; return; }
        const mark = s.work.miss ? 0 : s.work.help || text.open || !text.dataset.played ? 1 : 2;
        if (!s.work.read) plan.record(s,i,"listen",mark,s.work.issue || (s.work.miss ? "meaning" : ""),false,plan.day(),{aid:s.work.aid,unheard:!text.dataset.played});
        s.work = {i,step:"phrase",help:false,miss:0};
      });
      if (n) {
        point?.retry();
        return retry(n);
      }
      if (reading) point?.result("unheard","choice");
      voice(i,true);
    },b);
  }
  function choose(tab,selected = recommend().i) {
    endRun();
    const talk = tab === "talk";
    page(tab,talk ? "Luyện giao tiếp" : "Phòng luyện phát âm",`
      <p>${talk ? "Em chọn một câu chuyện để tập nói liên tục hoặc luyện nhanh hai lượt." :
        "Nghe một cụm, nói theo rồi thu thử để nghe lại. Em có thể so các từ máy nghe được với câu mẫu."}</p>
      <label class="formrow">Chọn chủ đề<select id="tSelect">${lessons[grade].map((_,i)=>
        `<option value="${i}" ${i === selected ? "selected" : ""}>Bài ${i+1} · ${lessonTitle(i)}${talk && (current().practice?.[i] || current().dialogues?.[i]) ? " · Đang luyện" : ""}</option>`).join("")}</select></label>
      ${talk ? `<div class="tc-memory"><h2>Trò chuyện cùng Cú</h2>
        <p>${young() ? "Con chọn tranh rồi nói cùng Cú. Có thể nhờ người lớn bật micro." :
        "Em chọn hướng câu chuyện, hỏi lại và xử lý khi tình huống thay đổi. Có thể dùng giọng nói."}</p>
        ${button("tDialog","Vào hội thoại",true)}</div><h2>Luyện nhanh · 2 lượt</h2>` : ""}
      <div class="t-quote" id="tPreview"></div>
      <div class="t-row">${button("tGo",talk ? "Bắt đầu trò chuyện" : "Nghe và tập nói",!talk)}
        ${talk ? button("tRole","Đổi vai với Cú") : ""}</div>
      ${talk && grade >= 8 ? "<p>Thử đặt một câu hỏi để kiểm tra thông tin. Em có thể bảo vệ ý kiến khác với mẫu nếu có lý do phù hợp.</p>" : ""}
      ${talk ? '<p class="small muted">Khi đổi vai, em hỏi để tìm chi tiết còn thiếu rồi kiểm tra lời Cú. Đôi khi Cú cũng nhầm đấy!</p>' : ""}`);
    const index = () => Number($("tSelect").value);
    const preview = () => {
      const i = index(), practice = current().practice?.[i];
      $("tPreview").textContent = talk ? TutorGuides.turn(grade,i,practice?.step || "talk").task : activity(grade,i).model;
      if (talk) {
        const dialogue = current().dialogues?.[i];
        $("tDialog").textContent = (dialogue ? "Tiếp tục · Lượt "+(dialogue.marks.length+2)+" / " : "Vào hội thoại · ")+TutorDialogue.count(grade,i)+(dialogue ? "" : " lượt");
        $("tGo").textContent = practice ? "Tiếp tục · "+steps[practice.step] : "Bắt đầu trò chuyện";
        $("tRole").textContent = current().role?.i === i ? "Tiếp tục đổi vai" : "Đổi vai với Cú";
      }
    };
    $("tSelect").onchange = preview;
    preview();
    on("tDialog",() => conversation(index()));
    on("tGo",() => talk ? practice(index()) : voice(index(),false));
    on("tRole",() => beginRole(index()));
  }
  function conversation(i) {
    begin(i,"dialogue",!!current().dialogues?.[i]);
    page("talk",lessonTitle(i),'<div id="tConversation"></div>');
    const back = () => choose("talk",i);
    function done(summary,followUp) {
      const count = mark => summary.marks.filter(m=>m===mark).length;
      const route = TutorDialogue.turn(grade,i,0).choices[summary.branch];
      const linked=missionRows()[TutorMissions.group(i)];
      page("talk","Đã kể xong câu chuyện!",`
        <div class="t-welcome">${mascot}<div><h2>${lessonTitle(i)}</h2>
        <p>Em đã chọn <strong lang="en">${esc(route)}</strong> và đi hết ${summary.marks.length+1} lượt.</p></div></div>
        <p>Sau lượt chọn đầu tiên · Tự làm ${count(2)} · Có gợi ý ${count(1)} · Cần luyện ${count(0)}.</p>
        <p class="small muted">Khi dùng giọng nói, máy chỉ so từ nhận được với mẫu. Chưa đánh giá phát âm.</p>
        ${linked.ready ? missionInvite(linked) : ""}
        ${followUp ? button("tdExtra","Nói thêm với AI") : ""}
        <div class="t-row">${button("tdAgain","Thử hướng khác",true)}${button("tdBack","Chọn bài khác")}${button("tdReport","Xem tiến bộ")}</div>`);
      on("tmRecommended",()=>mission(linked.id));
      on("tdExtra",()=>chat(i,"extra",false,{extra:{...followUp,situation:followUp.prompt}}));
      on("tdAgain",()=>conversation(i));
      on("tdBack",back);
      on("tdReport",report);
    }
    mic = mountTutorConversation({grade,i,metrics,current,save,button,readTask,sound,progress,coachPanel,coach,on,done,back});
  }
  function practice(i) {
    begin(i,"quick",!!current().practice?.[i]);
    chat(i,current().practice?.[i]?.step || "talk",false);
  }
  async function beginRole(i,replace = false) {
    const previous = current().role;
    if (previous && previous.i !== i && !replace) {
      page("talk","Em đang đổi vai ở bài "+(previous.i+1),`
        <p>${lessonTitle(previous.i)}</p>
        <p>Nếu chuyển bài, Cú sẽ bỏ lượt đổi vai đang dở. Kết quả đã ghi và buổi học chính vẫn được giữ.</p>
        <div class="t-row">${button("tKeep","Tiếp tục bài cũ",true)}${button("tSwitch","Đổi sang bài "+(i+1))}</div>`);
      on("tKeep",() => beginRole(previous.i));
      on("tSwitch",() => beginRole(i,true));
      return;
    }
    if (!previous || replace) await save(s => {
      const last = s.log.findLast(e => e.kind === "verify" && e.i === i) || s.log.findLast(e => e.kind === "verify");
      const variant = last ? 1-last.variant : Math.floor(Math.random()*2);
      s.role = {i,step:"ask",variant};
    });
    begin(i,"role",!!previous && !replace);
    chat(i,current().role.step,false);
  }
  async function beginTransfer(i) {
    let attempt,due;
    await save(s => {
      due=plan.checks(s)[i]?.due;
      attempt = plan.beginCheck(s,i);
    });
    if (!attempt) return today();
    begin(i,"transfer",attempt.reopened);
    metrics?.step("transfer").transfer(due,attempt);
    chat(i,"transfer",false,{attempt});
  }
  function voice(i,daily,index = 0,hidden = false,draft) {
    if (!draft && !daily) begin(i,"voice");
    draft ??= {};
    const point=metrics?.step("voice",daily ? 2 : 1);
    const a = activity(grade,i), parts = a.phrases;
    const [en,vi] = parts[index];
    const last = index === parts.length - 1;
    page(daily ? "today" : "voice",lessonTitle(i),`
      ${daily ? track("phrase") + '<p>Đúng rồi! <strong lang="en">'+esc(a.options[0].label)+'</strong> · '+esc(a.clue[1])+'</p>' : ''}
      <p>${young() ? "Con nghe rồi nói theo Cú. Che mẫu và thử lại nhé." : "Nghe phần tô màu, bắt chước nhịp rồi thử nói khi che mẫu."}</p>
      <div class="t-bubble">
        <p id="tScript" class="t-sample" lang="en" ${hidden ? "hidden" : ""}>${parts.map(([part],n)=>
          n === index ? "<mark>"+esc(part)+"</mark>" : esc(part)).join(" ")}</p>
        <div class="t-kicker">Cụm ${index+1} / ${parts.length}</div>
        <strong>${esc(vi)}</strong> ${readTask(vi,"Nghe nghĩa")}
        <div class="t-row">${sound(en,"Nghe cụm",0.68)}${sound(a.model,"Nghe cả mẫu",0.87)}${button("tHide",hidden ? "Hiện mẫu" : "Che mẫu")}</div>
        ${parts.length > 1 ? `<div class="t-row">${button("tPrev","← Cụm trước")}${button("tNext","Cụm sau →")}</div>` : ""}
      </div>
      ${coachPanel()}
      ${optionalMic()}${young() ? "" : '<p class="muted small">Bản thu sẽ mất khi em đổi cụm. Em có thể tự nghe và so với mẫu.</p>'}
      <div class="t-section"><b>${young() ? "Con đã nói thử chưa?" : "Em đã nói thử chưa?"}</b>
        <div class="t-row">${button("tVoiceOk",young() ? "Con tự nói được" : "Em tự nói được",true)}${button("tVoiceHelp","Còn cần mẫu")}</div>
        ${daily ? button("tSkip","Bỏ qua để trò chuyện") : ""}</div>`);
    attachMic(en);
    $("tScript").closest(".t-bubble").after(K12Stage.button(
      K12Course.english(lessons[grade][i][0], young(), a), () => {
        if (mic?.playing()) {
          $("tNotice").textContent = "Em dừng thu trước khi mở phần học từng bước nhé.";
          return false;
        }
        mic?.silence();
        stopSpeech();
      }, pic
    ));
    coach(i,"voice",TutorGuides.turn(grade,i,"talk"),(n,issue)=>save(st=>{
      plan.noteHelp(st,i,"voice",issue);
      const point = daily ? st.work : draft;
      point.help = true;
      point.issue = issue;
      point.aid = Math.max(point.aid || 0,n);
    }));
    on("tHide",() => {
      const node = $("tScript");
      node.hidden = !node.hidden;
      $("tHide").textContent = node.hidden ? "Hiện mẫu" : "Che mẫu";
    });
    if ($("tPrev")) {
      $("tPrev").disabled = index === 0;
      $("tNext").disabled = last;
      on("tPrev",() => voice(i,daily,index-1,$("tScript").hidden,draft));
      on("tNext",() => voice(i,daily,index+1,$("tScript").hidden,draft));
    }
    async function finishVoice(mark) {
      await save(s => {
        if (mark != null) {
          const w = daily ? s.work : draft;
          if (w.help && mark === 2) mark = 1;
          plan.record(s,i,"voice",mark,w?.issue || (mark === 2 ? "" : "fluency"),false,plan.day(),{aid:w?.aid});
        }
        if (daily) s.work = {i,step:"talk",help:false,miss:0};
      });
      if (mark==null) point?.result("skipped");
      if (daily) return chat(i,"talk",true);
      point?.finish();
      page("voice","Đã ghi nhận lượt tập nói",`<p>${mark === 2 ? "Lần tới thử nói cả câu mà không nhìn mẫu nhé." : "Nghe từng cụm chậm hơn rồi nối lại thành câu nhé."}</p>
        <div class="t-row">${button("againVoice","Luyện lại")}${button("tryTalk","Trò chuyện cùng chủ đề",true)}</div>`);
      on("againVoice",() => voice(i,false));
      on("tryTalk",() => practice(i));
    }
    on("tVoiceOk",() => finishVoice(2));
    on("tVoiceHelp",() => finishVoice(1));
    on("tSkip",() => finishVoice(null));
  }
  function chat(i,kind,daily,{attempt,extra} = {}) {
    const apply = kind === "use", asking = kind === "ask", checking = kind === "verify";
    const role = asking || checking, delayed = kind === "transfer";
    if (extra) begin(i,"extra");
    const point=metrics?.step(kind,(daily ? 3 : 1)+(apply || checking ? 1 : 0));
    const s = current(), variant = role ? s.role.variant : attempt?.variant;
    const turn = extra || TutorGuides.turn(grade,i,kind,variant);
    const {prompt} = turn, {level,issue:history,observed} = support(kind);
    const saved = daily ? s.work : role ? s.role : delayed ? plan.checks(s)[i] : !extra && s.practice?.[i];
    let aid = saved?.aid || (saved?.help ? 1 : 0), issue = saved?.issue || "", retrying = false;
    const replay = delayed && (attempt.reopened || attempt.round >= 2);
    const heading = extra ? "Câu hỏi thêm của AI · Tự chọn" :
      asking ? "Đổi vai 1 / 2 · Em hỏi trước" : checking ? "Đổi vai 2 / 2 · Cú nói đúng chưa?" :
      delayed ? (replay ? "Luyện tiếp · Đề đã xem" : "Sau 48 giờ · Tình huống mới") : "";
    const strong = observed && level === 2 && !aid;
    const directRole = apply && !aid && s.log.findLast(e=>e.i===i && e.kind==="talk")?.mark === 2;
    const tip = {
      hearing:"Nghe chậm từng đoạn rồi ghép lại theo thứ tự.",
      meaning:"Nếu chưa rõ một cụm, em có thể nghe lại từng ý.",
      reason:"Thử ghép các chi tiết bằng tiếng Việt trước khi nói.",
      grammar:"Khi cần, em có thể xem vài từ đầu rồi tự nối câu.",
      fluency:"Em có thể tập cụm đầu, che đi rồi tự nối câu.",
      words:"Hãy chọn một từ quan trọng rồi thử nói thành câu.",
    };
    page(daily || delayed ? "today" : "talk",lessonTitle(i),`
      ${heading ? `<div class="t-kicker">${heading}</div>` : daily ? track(kind) : progress(apply ? 2 : 1,2)}
      ${grade >= 8 && (apply || checking || delayed) ? `<p class="small muted">${i%2 === 0 ?
        "Nói ngắn gọn, giữ đúng các chi tiết trong đề. Nếu em suy đoán, hãy nói rõ đó là dự đoán." :
        "Thử nói trong 30–45 giây. Chọn chi tiết trong đề để giải thích ý của em."}</p>` : ""}
      ${turn.situation !== prompt ? `<details ${!apply || level === 0 ? "open" : ""}>
        <summary>${apply ? "Nhắc lại tình huống trước" : "Tình huống"}</summary>
        <p lang="en">${esc(turn.situation)}</p>${sound(turn.situation,"Nghe tình huống",rate(kind))}</details>` : ""}
      <div class="t-chat">${mascot}<div class="t-bubble">
        <p class="t-sample" lang="en">${esc(prompt)}</p>
        ${checking && !young() ? "<p>Câu cuối của Cú có hợp lý không? Em đồng ý hoặc sửa lại và giải thích nhé.</p>" : ""}
        ${strong && !young() && kind === "talk" ? `<details><summary>Đọc yêu cầu tiếng Việt</summary><p>${esc(turn.task)}</p></details>` : `<p>${esc(turn.task)}</p>`}
        <div class="t-row">${sound(prompt,"Nghe Cú",rate(kind))}${sound(prompt,"Nghe chậm",0.65)}${readTask(turn.task)}</div>
      </div></div>
      ${checking && young() ? `<div id="tMatch" class="t-match">
        <strong>Câu cuối của Cú đúng không?</strong>
        ${readTask("Câu cuối của Cú đúng không? Con chọn rồi nói lại bằng tiếng Anh nhé.","Cách chơi")}
        <div class="t-row">${button("tRight","✓ Đúng rồi")}${button("tWrong","↻ Cú nhầm rồi")}</div>
        <div id="tMatchResult" role="status"></div>
      </div>` : ""}
      ${directRole ? `<div class="t-row">${button("tRoleNow","Em muốn đổi vai ngay")}<span class="small muted">Cú giữ lượt vận dụng cho em.</span></div>` : ""}
      ${delayed && !replay && !aid ? "<p>Thử tự nói trước. Khi cần, em vẫn có thể mở gợi ý.</p>" : ""}
      ${aid ? "<p class='small muted'>Lượt này đã có gợi ý. Em thử lại bằng lời của mình nhé.</p>" :
        history && !delayed ? `<p class="small muted">${tip[history]}</p>` : ""}
      ${strong ? '<details id="tMoreHelp"><summary>Em cần giúp</summary>' : ""}
      <div id="tHelpButtons"></div>
      ${strong ? "</details>" : ""}
      <div id="tHelp" class="t-guide" hidden tabindex="-1" aria-live="polite"></div>
      ${coachPanel()}
      <div class="t-response">
        <div class="t-row">${button("tSelf",young() ? "Con đã nói · Nghe mẫu" : "Em đã nói · Tự đối chiếu",true)}</div>
        ${young() ? '<details id="tTools"'+(voiceMode ? ' open' : '')+'><summary>Cùng người lớn · Thu âm, gõ hoặc hỏi AI</summary>' : ""}
        <div id="tMic"></div>
        <label class="check"><input id="tVoiceMode" type="checkbox" ${voiceMode ? "checked" : ""}>Tự đọc lời Cú và chép sau khi em dừng thu</label>
        <p id="tVoiceNote" class="small muted" ${voiceMode ? "" : "hidden"}>Lần đầu cần mạng để tải bộ nhận dạng. Bấm Thu thử để bắt đầu. Em kiểm tra chữ và tự chọn gửi.</p>
        <label class="formrow">${asking ? "Câu hỏi của em" : "Câu trả lời của em"}
          <textarea id="tInput" lang="en" maxlength="600" rows="2" placeholder="Gõ tiếng Anh hoặc dùng lời đã chép…"></textarea>
        </label>
        <p class="small muted">Khi em gửi, AI nhận chữ trong ô, bài tập, lớp, mức hỗ trợ và kỹ năng cần luyện. Đừng ghi tên thật, địa chỉ hay số liên lạc. Hồ sơ không lưu đoạn trò chuyện.</p>
        ${button("tSend","Gửi cho gia sư AI")}
        ${young() ? "</details>" : ""}
      </div>
      <div id="tFeedback" aria-live="polite" tabindex="-1"></div>
      <details id="tDevice"><summary>Thiết bị gặp trục trặc?</summary>
        <p>Em có thể gõ hoặc nói trực tiếp, rồi tự đối chiếu. Cú sẽ ghi riêng lần gián đoạn này.</p>
        <div class="t-row">${button("tType","Chuyển sang gõ")}${button("tDefer","Dừng lượt này")}</div></details>`);
    const input = $("tInput"), result = $("tFeedback"), send = $("tSend"), self = $("tSelf");
    const owner = profile.id;
    attachMic(null,input);
    function readAloud(text) {
      if (!voiceMode || mic?.playing() || !result.isConnected) return;
      mic?.silence();
      say(text,"en-US",rate(kind),() => {
        if (result.isConnected) $("tNotice").textContent = "Chưa phát được giọng đọc. Em có thể xem lời trên màn hình.";
      });
    }
    $("tVoiceMode").onchange = e => {
      voiceMode = e.target.checked;
      $("tVoiceNote").hidden = !voiceMode;
      if (voiceMode) readAloud(prompt);
      else stopSpeech();
    };
    readAloud(prompt);
    send.disabled = true;
    function resetReply() {
      request?.abort();
      request = null;
      send.disabled = !input.value.trim();
      send.textContent = "Gửi cho gia sư AI";
      self.disabled = false;
      result.replaceChildren();
    }
    let revision = 0;
    input.oninput = () => {
      revision++;
      resetReply();
    };
    on("tRoleNow",() => beginRole(i));
    async function device(defer) {
      pause();
      resetReply();
      voiceMode = $("tVoiceMode").checked = false;
      $("tVoiceNote").hidden = true;
      await save(st => plan.device(st,i,kind));
      if (defer) return today();
      $("tDevice").hidden = true;
      if ($("tTools")) $("tTools").open = true;
      input.focus();
    }
    on("tType",() => device(false));
    on("tDefer",() => device(true));

    // Save before showing the clue. The first comparison uses a snapshot of
    // the help received BEFORE the attempt. A revision or reload uses the new value.
    async function remember(n,why,explicit = false) {
      const next = Math.max(aid,n);
      const diagnosis = why && (explicit || !issue || why !== "fluency") ? why : issue;
      if (explicit || (!extra && (next !== aid || diagnosis !== issue))) await save(st => {
        if (explicit && !replay) plan.noteHelp(st,i,kind,why);
        if (extra) return;
        let point;
        if (daily) {
          point = st.work;
          point.help = true;
        } else if (role) point = st.role;
        else if (delayed) point = plan.checkpoint(st,i);
        else {
          st.practice ??= {};
          point = st.practice[i] ??= {step:kind};
        }
        point.aid = next;
        if (diagnosis) point.issue = diagnosis;
      });
      aid = next;
      issue = diagnosis;
    }
    // Deciding whether Owl is right is an oral warm-up. Only a spoken
    // response confirmed below or a submitted answer completes this turn.
    async function judge(agrees) {
      stopSpeech();
      resetReply();
      const correct = agrees === (variant === 0);
      if (!correct) await remember(1,"reason");
      const message = correct ? "Đúng rồi! Con nói lại bằng tiếng Anh nhé." :
        "Con nghe lại lời Cú rồi thử chọn lần nữa nhé.";
      $("tMatchResult").innerHTML = `<p>${message}</p>${readTask(message,"Nghe Cú nhắc")}`;
      if (correct) $("tRight").disabled = $("tWrong").disabled = true;
    }
    on("tRight",() => judge(true));
    on("tWrong",() => judge(false));
    const trySpeaking = () => young() && !$("tTools").open ? self.focus() : input.focus();
    const help = mountTutorGuide({grade,i,kind,turn,on,button,sound,orderChoices,history,readTask,point,
      remember:(n,why) => { resetReply(); return remember(n,why); },
      focus:trySpeaking,
    });
    coach(i,kind,turn,(n,why)=>{
      resetReply();
      help.hide();
      return remember(n,why,true);
    },trySpeaking);
    async function finishTurn(mark,trial,ai = false,followUp) {
      if (mark === 2 && trial.aid) mark = 1;
      const adult = !ai && !!$("tAdult")?.checked;
      let recorded,scheduled;
      await save(st => {
        const initial=point && (apply || checking) && !plan.checks(st)[i];
        recorded = plan.record(st,i,kind,mark,trial.issue,ai,plan.day(),{...attempt,variant,aid:trial.aid,adult});
        if (initial) scheduled=st.checks[i].due;
        if (role) {
          if (asking) st.role = {i,step:"verify",variant};
          else delete st.role;
        } else if (daily) {
          if (apply) delete st.work;
          else st.work = {i,step:"use",help:false,miss:0};
        } else if (kind === "talk") {
          st.practice ??= {};
          st.practice[i] = {step:"use"};
        } else if (apply) delete st.practice[i];
      });
      if (delayed && !recorded) return today();
      if (asking) return chat(i,"verify",false);
      if (kind === "talk") return chat(i,"use",daily);
      if (scheduled) point.scheduled(scheduled);
      point?.finish();
      complete(i,kind,mark,followUp);
    }
    function retry() {
      point?.retry();
      retrying = true;
      resetReply();
      help.hide();
      trySpeaking();
    }
    function showReply() {
      result.focus({preventScroll:true});
      result.scrollIntoView({block:"nearest"});
    }
    on("tSelf",async () => {
      if (mic?.playing()) {
        $("tNotice").textContent = "Em dừng thu trước khi đối chiếu nhé.";
        return;
      }
      resetReply();
      help.hide();
      const trial = {aid,issue}, before = revision;
      await remember(3,"");
      if (revision !== before) return;
      self.disabled = true;
      const label = young() ? (trial.aid ? "Con nói được khi có gợi ý" : "Con tự nói được") :
        (trial.aid ? "Đã nói đủ với gợi ý" : "Em tự nói đủ ý");
      result.innerHTML = `<div class="t-bubble">
        <h2>${young() ? "Con nói được chưa?" : "Em đã nói đủ ý chưa?"}</h2>
        <p>${esc(turn.task)} ${young() ? "Con có thể nói khác Cú nhé." : "Câu của em có thể khác mẫu."}</p>
        <p class="t-sample" lang="en">${esc(turn.example)}</p>${sound(turn.example,"Nghe mẫu",0.78)}
        <label class="check t-observe"><input id="tAdult" type="checkbox">Người lớn đã nghe và xác nhận kết quả này</label>
        <div class="t-row">${button("tSolo",label,true)}
          ${button("tRetry","Che mẫu, thử lại")}${button("tNeed","Cần luyện thêm")}</div></div>`;
      on("tSolo",() => finishTurn(2,trial));
      on("tNeed",() => finishTurn(0,trial));
      on("tRetry",retry);
      showReply();
      if (young()) result.querySelector("[data-say]").click();
    });
    // Serialize the click with pending saves, but leave the learner free to
    // edit, self-check or leave while the network request is in flight.
    send.onclick = () => {
      const before = revision;
      void perform(() => {
        if (before === revision) void sendAnswer();
      },send);
    };
    async function sendAnswer() {
      const studentAnswer = input.value.trim();
      if (!studentAnswer || request) return;
      self.disabled = false;
      if (/https?:|www\.|[\w.]+@\w|(?:\d[\s().+-]*){7}/i.test(studentAnswer)) {
        result.textContent = "Hãy bỏ thông tin liên lạc hoặc địa chỉ trang web trước khi gửi nhé.";
        return;
      }
      if (mic?.playing()) {
        result.textContent = "Em dừng thu rồi kiểm tra lại câu trả lời nhé.";
        return;
      }
      const controller = request = new AbortController();
      const valid = () => request === controller && result.isConnected && profile.id === owner && input.value.trim() === studentAnswer;
      send.disabled = true;
      send.textContent = "Đang chờ gia sư…";
      result.textContent = "Đang chờ AI. Em có thể chọn Tự đối chiếu để học tiếp ngay.";
      try {
        const reply = await K12Assessment.tutorFeedback({
          grade, ...turn, kind, support:modes[level], retry:retrying, practiceFocus:issues[issue || history],
          extend:apply, studentAnswer
        },controller);
        await perform(async () => {
          if (!valid() || controller.signal.aborted) return;
          const ok = reply.verdict === "meets";
          const trial = {aid,issue:issue || reply.focus};
          if (!ok) retrying = true;
          await remember(1,reply.focus);
          if (!valid() || controller.signal.aborted) return;
          help.hide();
          const diagnose = !ok && kind === "talk" && ["reason","meaning","words"].includes(reply.focus);
          const next = asking ? "Nghe câu trả lời →" : kind === "talk" ? "Đổi tình huống →" : "Tổng kết";
          result.innerHTML = `<div class="t-bubble"><div class="t-kicker">${ok ? "Đã đủ ý" : "Thử thêm một lượt nhé"}</div>
            <p class="t-sample" lang="en">${esc(reply.reply)}</p>${sound(reply.reply,"Nghe lời đáp")}
            <p>${esc(reply.feedback)}</p><p>${esc(reply.nextStep)}</p>
            <div class="t-row">${diagnose ? button("tDiagnose","Cùng gỡ vướng",true) : ""}
            ${button("tAdvance",ok ? next : "Ghi lại để ôn sau",ok)}
            ${button("tRetry","Thử trả lời lại",!ok && !diagnose)}</div></div>`;
          on("tAdvance",() => finishTurn(ok ? 2 : 0,trial,true,reply.followUp));
          on("tRetry",retry);
          on("tDiagnose",() => help.probe(reply.focus === "reason" ? 1 : 0));
          readAloud(reply.reply);
          showReply();
        },result);
      } catch (error) {
        if (valid() && !controller.signal.aborted) point?.error("feedback");
        if (valid()) result.textContent = (controller.signal.aborted ? "Đã dừng nhận xét." : error.message) +
          " Em có thể tự đối chiếu hoặc thử gửi lại.";
      } finally {
        if (request === controller) {
          request = null;
          send.disabled = !input.value.trim();
          send.textContent = "Gửi lại cho gia sư AI";
        }
      }
    }
  }
  function complete(i,kind,mark,followUp) {
    const s = current(), a = activity(grade,i), check = plan.checks(s)[i];
    const apply = kind === "use", transfer = kind === "transfer", role = kind === "verify";
    const note = [
      "Cú đã ghi lại phần em muốn luyện thêm.",
      "Em đã nói được với gợi ý. Lần tới thử nói trước khi mở nhé.",
      role ? (young() ? "Con đã tự kiểm tra và nói lại với Cú." : "Em đã tự kiểm tra lời Cú và giải thích.") :
        transfer ? "Em đã tự dùng tiếng Anh trong tình huống này." :
        apply ? "Em đã tự trả lời khi nhiệm vụ thay đổi." : "Em đã tự trả lời câu hỏi thêm.",
    ][mark];
    const nextCheck = check?.due && check.due <= Date.now();
    const linked=missionRows()[TutorMissions.group(i)];
    page("today",role ? "Đã xong lượt đổi vai!" : "Em đã luyện xong!",`
      <div class="t-welcome">${mascot}<div><h2>${lessonTitle(i)}</h2><p>${note}</p></div></div>
      ${apply ? `<div class="t-appointment"><h2>Đến lượt em hỏi</h2><p>Tìm một chi tiết còn thiếu rồi kiểm tra lời Cú.</p>
        ${button("tRole","Đổi vai với Cú →",true)}</div>` : ""}
      ${(apply || role) && linked.ready ? missionInvite(linked) : ""}
      ${followUp ? `<div class="t-quote"><b>Gia sư AI hỏi thêm</b><p lang="en">${esc(followUp.prompt)}</p>
        ${button("tExtra","Nói thêm một lượt")}</div>` : ""}
      ${check?.due ? `<p class="t-kicker">${nextCheck ? "Đã đến hẹn. Mở Hôm nay để thử nhé." :
        "Mở Hôm nay từ "+appointment(check.due)+" để "+(check.round >= 2 ? "luyện lại." : "thử một tình huống mới.")}</p>` : ""}
      ${apply ? `<p>Đã ghi vào sổ tay · ${when(s.cards[i].due)}</p>
        <div class="t-quote"><strong lang="en">${esc(a.clue[0])}</strong><p>${esc(a.clue[1])}</p>${sound(a.clue[0])}</div>` : ""}
      <div class="t-row">${button("tAgain","Về Hôm nay",!apply)}${button("tProgress","Xem tiến bộ")}${button("tHome","Về trang học")}</div>`);
    on("tRole",() => beginRole(i));
    on("tmRecommended",()=>mission(linked.id));
    on("tAgain",today);
    on("tExtra",() => chat(i,"extra",false,{extra:{...followUp,situation:followUp.prompt}}));
    on("tProgress",report);
    on("tHome",showHome);
  }

  function when(due) {
    const delta = due - plan.day();
    if (delta <= 0) return "Đến lịch ôn";
    return delta === 1 ? "Ôn ngày mai" : "Ôn sau " + delta + " ngày";
  }
  function book() {
    endRun();
    const s = current(), keys = plan.cards(s), due = plan.due(s);
    const options = lessons[grade].map((_,i)=> s.cards[i] ? "" :
      `<option value="${i}">${i+1}. ${esc(activity(grade,i).clue[0])}</option>`).join("");
    page("book","Sổ tay của em",`
      <p>${keys.length} cụm từ · ${due.length} đến lịch ôn</p>
      <p class="small muted">Cụm mới ôn sau 1 ngày. Tự nhớ đúng vào ngày ôn sẽ giãn cách lên 3, 7 rồi 14 ngày. Cần gợi ý thì ngày mai thử lại.</p>
      ${keys.length ? button("tReview",due.length ? "Ôn các cụm đến hạn" : "Ôn trước",true) : "<p>Học cùng gia sư để tự thêm cụm từ, hoặc tự chọn một cụm bên dưới.</p>"}
      ${options ? `<div class="t-row t-add"><label class="formrow">Thêm từ bài học<select id="tPick">${options}</select></label>${button("tAdd","Thêm vào sổ")}</div>` : ""}
      <div class="t-shelf">${keys.map(i => {
        const a = activity(grade,i), c = s.cards[i], last = s.log.findLast(e=>e.i === i && e.issue);
        return `<article><div class="t-kicker">Bài ${i+1} · ${when(c.due)}</div>
          <h3 lang="en">${esc(a.clue[0])}</h3><p>${esc(a.clue[1])}</p>
          ${last ? '<p class="muted small">Đã luyện · '+ issues[last.issue] +'</p>' : ""}
          <div class="t-row">${sound(a.clue[0],"Nghe",0.72)}<button data-review="${i}">Ôn cụm này</button></div></article>`;
      }).join("")}</div>`);
    on("tReview",() => review(due.length ? due : keys,false));
    on("tAdd",async () => {
      const i = Number($("tPick").value);
      await save(st => plan.addCard(st,i));
      book();
      $("tNotice").textContent = "Đã thêm cụm từ bài " + (i+1) + ".";
    });
    for (const b of document.querySelectorAll("[data-review]"))
      b.onclick = () => perform(() => review([Number(b.dataset.review)],false),b);
  }
  function review(keys,daily,index=0) {
    const i = keys[index], a = activity(grade,i);
    begin(i,"review");
    const point=metrics?.step("recall");
    const last = index === keys.length-1;
    page(daily ? "today" : "book","Ôn trước khi xem nghĩa",`
      ${progress(index+1,keys.length)}<p>${young() ? "Con nghe rồi nói xem từ này có nghĩa gì nhé." :
        "Nhớ lại nghĩa của cụm này rồi nói một câu có dùng cụm đó nhé."}</p>
      <div class="t-bubble"><p class="t-sample" lang="en">${esc(a.clue[0])}</p>
        <div class="t-row">${sound(a.clue[0],"Nghe chậm",0.68)}${button("tReveal","Xem nghĩa",true)}</div>
      </div>
      <div id="tAnswer" hidden>
        <h2>${esc(a.clue[1])}</h2>${readTask(a.clue[1],"Nghe nghĩa")}<p>Dễ nhầm với <span lang="en">${esc(a.contrast[0])}</span> · ${esc(a.contrast[1])}</p>
        ${sound(a.contrast[0],"Nghe để phân biệt",0.75)}
        <p class="t-quote" lang="en">${esc(a.audio)}</p>
        <div class="t-row">${button("tKnow","Em đã nhớ",true)}${button("tForget","Em cần ôn lại")}</div>
      </div><div id="tReviewDone" role="status"></div>
      ${daily ? button("tJump","Sang bài hôm nay") : ""}`);
    on("tReveal",() => {
      $("tReveal").hidden = true;
      $("tAnswer").hidden = false;
      $("tKnow").focus();
    });
    on("tJump",start);
    async function answerCard(ok) {
      await save(st => plan.record(st,i,"recall",ok ? 2 : 0,ok ? "" : "words"));
      point?.finish();
      $("tAnswer").hidden = true;
      if ($("tJump")) $("tJump").hidden = true;
      $("tReviewDone").innerHTML = `<p>${when(current().cards[i].due)}</p>${button("tMore",!last ? "Cụm tiếp theo" : daily ? "Bắt đầu bài học" : "Về sổ tay",true)}`;
      on("tMore",last ? daily ? start : book : () => review(keys,daily,index+1));
      $("tMore").focus();
    }
    on("tKnow",() => answerCard(true));
    on("tForget",() => answerCard(false));
  }
  // A short practice from the map must never replace a daily lesson in progress.
  function listenPractice(i) {
    begin(i,"listening");
    const point=metrics?.step("listen");
    const a=activity(grade,i);
    page("report",lessonTitle(i),`<p class="t-kicker">Luyện nghe riêng · Nghe rồi chọn một đáp án.</p>
      ${listeningTask(a)}
      <div id="tResult" role="status"></div>
      ${button("tMapBack","Về bản đồ năng lực")}`);
    const script=document.querySelector("[data-transcript]"), result=$("tResult");
    let helped=false, recorded=false;
    script.ontoggle=()=>{
      if (!script.open) return;
      helped=true;
      if (!script.dataset.failed) point?.help("clue");
    };
    script.addEventListener("unavailable",()=>perform(async()=>{
      await save(st=>plan.device(st,i,"listen"));
      $("tReadNote").hidden=false;
    },script),{once:true});
    on("tMapBack",()=>report("listen"));
    const buttons=[...document.querySelectorAll("[data-pick]")];
    for (const b of buttons) b.onclick=()=>perform(async()=>{
      const n=+b.dataset.pick;
      stopSpeech();
      const played=script.dataset.played && !script.dataset.failed;
      if (!played && !script.open && !script.dataset.failed) {
        result.textContent="Em bấm Nghe trước nhé. Nếu chưa nghe được, em mở lời nghe để tập đọc.";
        return;
      }
      if (!recorded && played) {
        await save(st=>plan.record(st,i,"listen",n ? 0 : helped || script.open ? 1 : 2,n ? "meaning" : ""));
        recorded=true;
      }
      if (n) point?.retry();
      else {
        if (!recorded) point?.result("unheard","choice");
        point?.finish();
      }
      helped=true;
      for (const btn of buttons) {
        btn.setAttribute("aria-pressed",String(btn===b));
        if (!n) btn.disabled=true;
      }
      const feedback=n ? a.options[n].hint+" Thử lại nhé!" : "Đúng rồi!";
      result.innerHTML=`<div class="t-bubble"><b>${esc(feedback)}</b>
        <p><span lang="en">${esc(a.clue[0])}</span> · ${esc(a.clue[1])}</p>
        ${sound(a.clue[0],"Nghe manh mối",.68)} ${readTask(feedback,"Nghe nhận xét")}
        ${!recorded ? "<p>Chỉ tập đọc. Lượt này không tính vào kết quả nghe.</p>" : ""}</div>`;
      result.scrollIntoView({block:"nearest"});
      if (!n) $("tMapBack").focus({preventScroll:true});
    },b);
  }
  async function practiceSkill(a) {
    if (a.key==="words") {
      if (!current().cards[a.i]) await save(st=>plan.addCard(st,a.i));
      return review([a.i],false);
    }
    if (a.key==="talk") return conversation(a.i);
    if (a.key==="ask") return beginRole(a.i);
    if (a.key==="transfer") return a.due ? beginTransfer(a.i) : mission(a.id);
    const w=current().work;
    if (w?.step==="listen" && w.i===a.i) return start();
    listenPractice(a.i);
  }
  function report(openSkill) {
    endRun();
    const s = current(), r = plan.report(s), due = plan.due(s);
    const end = new Date(), start = new Date(end);
    start.setDate(end.getDate()-6);
    const dates = start.toLocaleDateString("vi-VN") + " – " + end.toLocaleDateString("vi-VN");
    const ratio = row => row.total ? row.solo+"/"+row.total : "Chưa có lượt";
    const waiting = plan.pending(s).length;
    const counts = [["self","Em tự đánh giá"],["adult","Người lớn xác nhận"],["ai","AI nhận xét"]];
    if (r.sources.local) counts.push(["local","Khớp mẫu trên máy"]);
    const sourceText = counts.map(([key,label])=>label+" "+r.sources[key]).join(" · ");
    const fresh = counts.filter(([key])=>r.checks[key]).map(([key,label])=>
      label+" "+r.soloChecks[key]+"/"+r.checks[key]).join(" · ");
    page("report","Tiến bộ của em",`
      <p class="t-student"><strong>${esc(profile.name)} · ${gradeName(grade)}</strong> · ${dates}</p>
      <div class="t-numbers">${[[r.days,"ngày luyện"],[r.topics.length,"bài đã luyện"],[due.length,"cụm đến hạn"]].map(([n,l]) =>
        `<div><strong>${n}</strong><span>${l}</span></div>`).join("")}</div>
      <h2 class="tm-heading">Bản đồ năng lực · 28 ngày</h2>
      <div id="tSkillMap"></div>
      <h2>Tiến bộ trong 7 ngày</h2>
      <p class="small">Lượt tự làm / tổng số lượt</p>
      <table><thead><tr><th>Hoạt động</th><th>7 ngày qua</th><th>7 ngày trước</th></tr></thead>
        <tbody>${r.stats.map(row => `<tr><th>${skills[row.kind]}</th><td>${ratio(row)}</td><td>${ratio(row.previous)}</td></tr>`).join("")}</tbody>
      </table>
      <p class="small"><strong>Các lượt nói</strong> · ${sourceText}</p>
      ${fresh ? `<p class="small"><strong>Tự làm đề mới sau 48 giờ</strong> · ${fresh}</p>` : ""}
      <p class="small">Mức giúp cao nhất trong mỗi lượt nói · Gợi ý ${r.aids[0]} · Cụm đầu ${r.aids[1]} · Mẫu ${r.aids[2]}</p>
      <p class="muted small">Đã tách ${r.devices} lần gián đoạn do thiết bị và ${r.repeated} lượt làm lại đề hẹn khỏi bảng trên.
        ${r.seen ? "Tách thêm "+r.seen+" bước nhiệm vụ đã xem. " : ""}${r.unheard ? "Bỏ qua "+r.unheard+" lượt chưa phát tiếng. " : ""}
        Lượt tự làm được ghi trước gợi ý và trước khi thử lại. Nói theo mẫu và nhớ từ do em tự đánh giá.</p>
      ${waiting ? `<p class="t-kicker">Có ${waiting} bài đến hẹn trong mục Hôm nay.</p>` : ""}
      <div class="t-bubble"><h2>Cùng gia đình và giáo viên</h2>
        ${r.topics.length ? "<p>Bài luyện gần nhất · "+lessonTitle(r.topics[0])+"</p>" : ""}
        ${r.focus ? `<p>Em cần giúp về <strong>${issues[r.focus]}</strong> trong ${r.needs[r.focus]} lượt.</p>
          <p>Bài ${r.focusLesson+1} · ${lessonTitle(r.focusLesson)}. ${plan.advice(r.focus,grade)}</p>${r.needs[r.focus] >= 3 ? "<p><b>Nên cùng giáo viên xem lại phần này.</b> Thử một câu dễ hơn để tìm chỗ em vướng.</p>" : ""}` :
          "<p>Sau buổi học, đổi một chi tiết nhỏ rồi mời em trả lời mà không nhìn mẫu.</p>"}
        <a href="../docs/Phieu-Tieng-Anh.html" target="_blank" rel="noopener">Mở phiếu học thử theo khối</a>
      </div>
      ${r.topics.length ? `<details><summary>Các bài đã luyện tuần này</summary>${r.topics.map(i=>
        `<p>Bài ${i+1} · ${lessonTitle(i)}<br><span lang="en">${esc(activity(grade,i).clue[0])}</span></p>`).join("")}</details>` : ""}
      <div class="t-section"><h2>Làm quen ban đầu</h2><p>${initialSummary(s)}</p>
        <details><summary>Gợi ý hiện tại theo từng kỹ năng</summary>
          <p class="small">Cú so hai tình huống khác nhau gần nhất của cùng kỹ năng. Khi chưa đủ dữ liệu, em có thể thử trước rồi mở gợi ý.</p>
          ${r.stats.map(({kind}) => {
            const info = support(kind);
            return `<p><strong>${skills[kind]}</strong> · ${modes[info.level]}${info.issue ? " · "+issues[info.issue] : ""}</p>`;
          }).join("")}</details>
        <div class="t-row">${button("tRetake",s.base.length === 5 ? "Làm lại 5 lượt" : "Tiếp tục làm quen")}${button("tPrint","In báo cáo")}</div>
        <div id="tConfirm"></div>
      </div>`);
    const host=$("tSkillMap");
    TutorMap.render(host,grade,s,{next:recommend().i,open:openSkill,
      practice:(action,link)=>perform(()=>practiceSkill(action),link)});
    const selected=host.querySelector("details[open] > summary");
    if (selected) {
      selected.focus({preventScroll:true});
      selected.scrollIntoView({block:"start"});
    }
    on("tPrint",() => window.print());
    on("tRetake",() => {
      if (s.base.length < 5) return diagnostic();
      $("tConfirm").innerHTML = '<p>Làm lại sẽ thay kết quả làm quen. Sổ tay và lịch sử học vẫn được giữ.</p>'+button("tRedo","Bắt đầu lại");
      on("tRedo",async () => { await save(st => { st.base = []; }); diagnostic(); });
    });
  }
  return { invite, open, pause, leave(){ endRun();leave(); },get point(){return metrics?.current;} };
})();
