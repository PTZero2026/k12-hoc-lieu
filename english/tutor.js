"use strict";

const EnglishTutor = (() => {
  const plan = TutorPlan;
  const modes = ["Hỗ trợ từng bước", "Luyện vừa sức", "Tự thử thách"];
  const skills = {listen:"Nghe hiểu", talk:"Trả lời", use:"Vận dụng", recall:"Nhớ cụm từ", voice:"Nói theo mẫu"};
  const issues = {meaning:"hiểu đúng ý",words:"dùng từ",grammar:"ngữ pháp",fluency:"diễn đạt thành câu"};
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
  let grade, mic, request, voiceMode = false;
  const current = () => profile.tutor?.[grade] || plan.empty();
  const lessonTitle = i => esc(lessons[grade][i][0]);
  const recommend = () => plan.recommend(profile, grade, current(), lessons[grade].length);
  const rate = () => [0.7,0.84,0.95][plan.level(current())];
  const button = (id, label, primary = false) =>
    `<button type="button" id="${id}"${primary ? ' class="primary"' : ''}>${label}</button>`;
  const sound = (text,label = "Nghe",speed = rate(),lang = "en-US") =>
    `<button type="button" data-say="${esc(text)}" data-rate="${speed}" data-lang="${lang}">${icon("hear")}${label}</button>`;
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
    await change(p => {
      p.tutor ??= {};
      const state = p.tutor[grade] ??= plan.empty();
      edit(state);
    });
  }
  function invite(g) {
    const state = profile.tutor?.[g] || plan.empty();
    const count = plan.due(state).length;
    const card = document.createElement("section");
    card.className = "t-invite";
    card.innerHTML = `${mascot}<div><h2>Gia sư tiếng Anh 1 kèm 1</h2>
      <p>${state.work ? "Tiếp tục buổi học riêng của em." : count ? "Hôm nay em có " + count + " cụm từ đến lịch ôn." :
        state.base.length === 5 ? modes[plan.level(state)] + " · Nghe, trả lời và thử tình huống mới." :
        "Làm quen với gia sư và tìm cách học phù hợp với em."}</p></div>
      ${button("openTutor","Học cùng gia sư →")}`;
    $("app").prepend(card);
    on("openTutor", () => open(g));
  }
  function open(g) {
    clearMedia();
    voiceMode = false;
    grade = g;
    screen = "tutor";
    today();
  }
  function page(tab, title, html) {
    leave();
    clearNotice();
    const tabs = [
      ["today","Hôm nay",today], ["talk","Giao tiếp",() => choose("talk")],
      ["voice","Phát âm",() => choose("voice")], ["book","Sổ tay",book], ["report","Tiến bộ",report],
    ];
    $("app").innerHTML = `<div class="tutor">
      <div class="row spread"><button id="back" class="subtle">← Trang học</button><span class="tag">Gia sư 1 kèm 1 · Lớp ${grade}</span></div>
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
      if (script) script.dataset.played = "true";
      say(b.dataset.say,b.dataset.lang,Number(b.dataset.rate),() => {
        if (!root.isConnected) return;
        $("tNotice").textContent = "Chưa phát được giọng đọc. Em có thể đọc lời trên màn hình.";
        if (script) script.open = true;
      });
    };
    window.scrollTo(0,0);
    moveFocus("tTitle");
  }
  function today() {
    const s = current(), due = plan.due(s), {i,reason} = recommend();
    const ready = s.base.length === 5;
    const primary = s.work || ready;
    const startLabel = s.work ? "Tiếp tục · " + steps[s.work.step] : due.length ? "Ôn rồi học tiếp" : "Bắt đầu buổi học";
    page("today","Hôm nay em muốn luyện gì?",`
      <div class="t-welcome">${mascot}<div>
        <strong>${ready ? modes[plan.level(s)] : "Làm quen trong 5 lượt"}</strong>
        <p>${ready ? "Gia sư điều chỉnh tốc độ nghe và gợi ý theo các lượt gần đây." :
          "Nghe, chọn nghĩa và thử nói để gia sư điều chỉnh tốc độ và gợi ý. Em có thể học ngay."}</p>
        ${ready ? button("tStats","Xem kết quả làm quen") : button("tBase",s.base.length ? "Tiếp tục làm quen · "+(s.base.length+1)+"/5" : "Làm quen với gia sư",!primary)}
      </div></div>
      <div class="t-section"><div class="t-kicker">Buổi học của em · Bài ${i+1}</div>
      <h2>${lessonTitle(i)}</h2><p>${reason}</p>
      <ol class="t-path">${Object.entries(steps).map(([key,label]) => `<li ${s.work?.step === key ? 'aria-current="step"' : ''}>${label}</li>`).join("")}</ol>
      <div class="t-row">${button("tStart",startLabel,primary)}${button("tBook","Sổ tay · "+due.length+" cần ôn")}</div></div>
      <p class="small muted">Buổi học riêng giữ nguyên vị trí bài chính. Em có thể nói trực tiếp hoặc gõ. Gia sư chỉ gửi chữ khi em chọn gửi cho AI.</p>`);
    on("tBase",diagnostic);
    on("tStats",report);
    on("tStart",() => due.length && !s.work ? review(due.slice(0,3),true) : start());
    on("tBook",book);
  }
  function progress(n,max) {
    return `<div class="t-kicker">Lượt ${n} / ${max}</div><progress value="${n}" max="${max}"></progress>`;
  }
  function orderChoices(labels) {
    const order = labels.map((_,i) => i);
    for (let j=order.length-1;j>0;j--) {
      const at = Math.floor(Math.random()*(j+1));
      [order[j],order[at]] = [order[at],order[j]];
    }
    return `<div class="t-choices">${order.map(n=>`<button data-pick="${n}">${esc(labels[n])}</button>`).join("")}</div>`;
  }
  function transcript(text) {
    return `<details data-transcript><summary>Đọc lời nghe</summary><p lang="en">${esc(text)}</p></details>`;
  }
  function diagnostic() {
    const s = current(), n = s.base.length;
    if (n === 5) return baseline();
    const test = plan.diagnostic(grade,s.base);
    const a = activity(test.grade,test.i);
    const talk = test.kind === "talk", words = test.kind === "words";
    const labels = words ? [a.clue[1],a.contrast[1]] : a.options.map(o => o.label);
    const prompt = words ? a.clue[0] : a.audio;
    let helped = false;
    page("today",talk ? "Thử nói một lượt" : words ? "Cụm này có nghĩa gì?" : "Nghe và chọn",`
      ${progress(n+1,5)}
      <p>${talk ? esc(a.translation || a.speak) : words ? "Chọn nghĩa phù hợp nhất." : esc(a.question)}</p>
      <div class="t-row">${sound(prompt,"Nghe tiếng Anh",0.86)}${sound(prompt,"Nghe chậm",0.68)}</div>
      ${words || talk ? `<p class="t-quote" lang="en">${esc(prompt)}</p>` : transcript(prompt)}
      ${talk ? `<p>${esc(a.englishPrompt ? a.speak : "Em thử nói bằng tiếng Anh nhé.")}</p>
        <div id="tMic"></div>
        <details id="baseHelp"><summary>Xem một câu mẫu</summary><p lang="en">${esc(a.model)}</p>${sound(a.model)}</details>
        <p>Em tự thấy thế nào?</p><div class="t-row">${button("baseSolo","Em tự nói được",true)}
        ${button("baseSome","Em cần gợi ý")}${button("baseMore","Em chưa nói được")}</div>` :
        orderChoices(labels) + '<div role="status" id="tResult"></div>'}`);
    const help = $("baseHelp") || document.querySelector("[data-transcript]");
    if (help) help.ontoggle = () => { if (help.open) helped = true; };
    async function submit(mark, choice) {
      if (current().base.length !== n) return;
      stopSpeech();
      if (mark === 2 && (helped || help?.open || (test.kind === "listen" && !help.dataset.played))) mark = 1;
      await save(st => st.base.push(mark));
      if (talk) return baseline();
      const target = $("tResult");
      for (const b of document.querySelectorAll("[data-pick]")) {
        b.disabled = true;
        if (+b.dataset.pick === choice) b.setAttribute("aria-pressed","true");
      }
      target.innerHTML = `<div class="t-bubble"><b>${mark ? "Đúng rồi!" : "Cùng xem lại nhé."}</b>
        <p>${esc(!mark && !words ? a.options[choice].hint : "")}</p>
        <p><span lang="en">${esc(a.clue[0])}</span> · ${esc(a.clue[1])}</p>
        ${!words && !mark ? "<p>Đáp án đúng là <b>"+esc(labels[0])+"</b>.</p>" : ""}
        <div class="t-row">${sound(a.clue[0],"Nghe lại",0.68)}${button("baseNext","Tiếp tục →",true)}</div></div>`;
      on("baseNext",diagnostic);
      $("baseNext").focus();
    }
    if (talk) {
      mic = mountTutorMic($("tMic"));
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
    const pair = (m,n) => [m,n].filter(v => v === 2).length + "/2 tự làm";
    return `Nghe · ${pair(a,c)}<br>Từ vựng · ${pair(b,d)}<br>Nói · ${["cần tập thêm","cần gợi ý","tự nói được"][e]} (tự đánh giá)`;
  }
  function baseline() {
    const s = current();
    page("today","Cách học dành cho em",`<div class="t-welcome">${mascot}
      <div><h2>${modes[plan.level(s)]}</h2><p>${initialSummary(s)}</p></div></div>
      <p>${["Em sẽ nghe chậm, có gợi ý tiếng Việt và tập từng cụm ngắn.","Em thử tự trả lời trước, cần thì mở gợi ý từng bước.","Em thử nghe ở tốc độ tự nhiên rồi giải thích câu trả lời bằng tiếng Anh."][plan.level(s)]}</p>
      <p class="small muted">Đây là gợi ý ban đầu, có thể thay đổi sau mỗi lượt học.</p>
      ${button("afterBase","Xem bài được đề xuất →",true)}`);
    on("afterBase",today);
  }

  async function start() {
    if (!current().work) {
      const {i} = recommend();
      await save(s => { s.work = { i, step:"listen", help:false, miss:0 }; });
    }
    const {i,step} = current().work;
    if (step === "listen") listenStep(i);
    else if (step === "phrase") voice(i,true);
    else chat(i,step,true);
  }
  function track(step) {
    const n = Object.keys(steps).indexOf(step);
    return `<div class="t-kicker">Bước ${n+1} / 4 · ${steps[step]}</div>`;
  }
  function listenStep(i) {
    const a = activity(grade,i), w = current().work;
    page("today",lessonTitle(i),`${track("listen")}<h2>${esc(a.question)}</h2>
      <div class="t-row">${sound(a.audio,"Nghe",rate())}${sound(a.audio,"Nghe chậm",0.65)}</div>
      ${transcript(a.audio)}${orderChoices(a.options.map(o => o.label))}
      <div id="tResult" role="status"></div>`);
    const text = document.querySelector("[data-transcript]");
    text.ontoggle = () => {
      if (text.open && !current().work?.help) perform(() => save(s => {
        if (s.work?.step === "listen") s.work.help = true;
      }),text);
    };
    const choices = [...document.querySelectorAll("[data-pick]")];
    function retry(n) {
      for (const b of choices) b.setAttribute("aria-pressed",String(+b.dataset.pick === n));
      $("tResult").innerHTML = `<div class="t-bubble"><b>Thử lại nhé</b><p>${esc(a.options[n].hint)}</p>
        <p><span lang="en">${esc(a.clue[0])}</span> · ${esc(a.clue[1])}</p>${sound(a.clue[0],"Nghe manh mối",0.68)}</div>`;
      $("tResult").scrollIntoView({block:"nearest"});
    }
    if (w.miss) retry(w.miss);
    for (const b of choices) b.onclick = () => perform(async () => {
      if (current().work?.step !== "listen") return;
      stopSpeech();
      const n = +b.dataset.pick;
      await save(s => {
        if (n) { s.work.miss = n; s.work.help = true; return; }
        const mark = s.work.miss ? 0 : s.work.help || text.open || !text.dataset.played ? 1 : 2;
        plan.record(s,i,"listen",mark,mark === 2 ? "" : "meaning");
        s.work = {i,step:"phrase",help:false,miss:0};
      });
      if (n) return retry(n);
      voice(i,true);
    },b);
  }
  function choose(tab) {
    const talk = tab === "talk", selected = recommend().i;
    page(tab,talk ? "Luyện giao tiếp" : "Phòng luyện phát âm",`
      <p>${talk ? "Hai lượt trò chuyện. Trả lời gia sư rồi vận dụng khi câu hỏi thay đổi." :
        "Nghe một cụm, nói theo rồi thu thử để nghe lại. Em có thể so các từ máy nghe được với câu mẫu."}</p>
      <label class="formrow">Chọn chủ đề<select id="tSelect">${lessons[grade].map((_,i)=>
        `<option value="${i}" ${i === selected ? "selected" : ""}>Bài ${i+1} · ${lessonTitle(i)}</option>`).join("")}</select></label>
      <div id="tPreview" class="t-quote"></div>
      ${button("tGo",talk ? "Bắt đầu trò chuyện" : "Nghe và tập nói",true)}`);
    const preview = () => {
      const i = Number($("tSelect").value);
      $("tPreview").textContent = talk ? tutorTurn(grade,i,false).task : activity(grade,i).model;
    };
    $("tSelect").onchange = preview;
    preview();
    on("tGo",() => {
      const i = Number($("tSelect").value);
      if (talk) chat(i,"talk",false);
      else voice(i,false);
    });
  }
  function voice(i,daily,index = 0,hidden = false) {
    const a = activity(grade,i), parts = a.phrases;
    const [en,vi] = parts[index];
    const last = index === parts.length - 1;
    page(daily ? "today" : "voice",lessonTitle(i),`
      ${daily ? track("phrase") + '<p>Đúng rồi! <strong lang="en">'+esc(a.options[0].label)+'</strong> · '+esc(a.clue[1])+'</p>' : ''}
      <p>Nghe phần tô màu, bắt chước nhịp rồi thử nói khi che mẫu.</p>
      <div class="t-bubble">
        <p id="tScript" class="t-sample" lang="en" ${hidden ? "hidden" : ""}>${parts.map(([part],n)=>
          n === index ? "<mark>"+esc(part)+"</mark>" : esc(part)).join(" ")}</p>
        <div class="t-kicker">Cụm ${index+1} / ${parts.length}</div>
        <strong>${esc(vi)}</strong>
        <div class="t-row">${sound(en,"Nghe cụm",0.68)}${sound(a.model,"Nghe cả mẫu",0.87)}${button("tHide",hidden ? "Hiện mẫu" : "Che mẫu")}</div>
        ${parts.length > 1 ? `<div class="t-row">${button("tPrev","← Cụm trước")}${button("tNext","Cụm sau →")}</div>` : ""}
      </div>
      <div id="tMic"></div><p class="muted small">Bản thu sẽ mất khi em đổi cụm. Em có thể tự nghe và so với mẫu.</p>
      <div class="t-section"><b>Em đã nói thử chưa?</b>
        <div class="t-row">${button("tVoiceOk","Em tự nói được",true)}${button("tVoiceHelp","Còn cần mẫu")}</div>
        ${daily ? button("tSkip","Bỏ qua để trò chuyện") : ""}</div>`);
    mic = mountTutorMic($("tMic"),en);
    on("tHide",() => {
      const node = $("tScript");
      node.hidden = !node.hidden;
      $("tHide").textContent = node.hidden ? "Hiện mẫu" : "Che mẫu";
    });
    if ($("tPrev")) {
      $("tPrev").disabled = index === 0;
      $("tNext").disabled = last;
      on("tPrev",() => voice(i,daily,index-1,$("tScript").hidden));
      on("tNext",() => voice(i,daily,index+1,$("tScript").hidden));
    }
    async function finishVoice(mark) {
      await save(s => {
        if (mark != null) plan.record(s,i,"voice",mark,mark === 2 ? "" : "fluency");
        if (daily) s.work.step = "talk";
      });
      if (daily) return chat(i,"talk",true);
      page("voice","Đã ghi nhận lượt tập nói",`<p>${mark === 2 ? "Lần tới thử nói cả câu mà không nhìn mẫu nhé." : "Nghe từng cụm chậm hơn rồi nối lại thành câu nhé."}</p>
        <div class="t-row">${button("againVoice","Luyện lại")}${button("tryTalk","Trò chuyện cùng chủ đề",true)}</div>`);
      on("againVoice",() => voice(i,false));
      on("tryTalk",() => chat(i,"talk",false));
    }
    on("tVoiceOk",() => finishVoice(2));
    on("tVoiceHelp",() => finishVoice(1));
    on("tSkip",() => finishVoice(null));
  }
  function chat(i,step,daily,extra) {
    const apply = step === "use";
    const turn = extra || tutorTurn(grade,i,apply);
    const starter = turn.example.split(" ").slice(0,2).join(" ");
    const level = plan.level(current());
    let helped = daily && current().work.help, issue = "", retrying = false;
    const prompt = turn.prompt;
    const lastIssue = current().log.findLast(item => item.i === i && item.issue)?.issue;
    page(daily ? "today" : "talk",lessonTitle(i),`
      ${extra ? '<div class="t-kicker">Câu hỏi thêm của AI · Tự chọn</div>' : daily ? track(step) : progress(apply ? 2 : 1,2)}
      ${turn.situation !== prompt ? `<details ${!daily && !apply || level === 0 ? "open" : ""}>
        <summary>${apply ? "Nhắc lại tình huống trước" : "Tình huống"}</summary>
        <p lang="en">${esc(turn.situation)}</p>${sound(turn.situation,"Nghe tình huống")}</details>` : ""}
      <div class="t-chat">${mascot}<div class="t-bubble">
        <p class="t-sample" lang="en">${esc(prompt)}</p>
        ${level === 2 && prompt !== turn.situation ? `<details><summary>Đọc yêu cầu tiếng Việt</summary><p>${esc(turn.task)}</p></details>` : `<p>${esc(turn.task)}</p>`}
        <div class="t-row">${sound(prompt,"Nghe gia sư")}${sound(prompt,"Nghe chậm",0.65)}</div>
      </div></div>
      <label class="check"><input id="tVoiceMode" type="checkbox" ${voiceMode ? "checked" : ""}>Tự đọc lời gia sư và chép sau khi em dừng thu</label>
      <p id="tVoiceNote" class="small muted" ${voiceMode ? "" : "hidden"}>Lần đầu cần mạng để tải bộ nhận dạng. Bấm Thu thử để bắt đầu. Em kiểm tra chữ và tự chọn gửi.</p>
      <div class="t-row">${button("tHint","Gợi ý mở đầu")}${button("tExample","Xem câu mẫu")}</div>
      <div id="tHelp" hidden class="t-quote" aria-live="polite"></div>
      <div id="tMic"></div>
      <label class="formrow">Câu trả lời của em
        <textarea id="tInput" lang="en" maxlength="600" rows="2" placeholder="Gõ tiếng Anh hoặc dùng lời đã chép…"></textarea>
      </label>
      <p class="small muted">Khi em gửi, AI nhận chữ trong ô, bài tập, lớp, mức hỗ trợ và kỹ năng cần luyện. Đừng ghi tên thật, địa chỉ hay số liên lạc. Hồ sơ không lưu đoạn trò chuyện.</p>
      <div class="t-row">${button("tSend","Gửi cho gia sư AI",true)}${button("tSelf","Tự đối chiếu")}</div>
      <div id="tFeedback" aria-live="polite"></div>`);
    const input = $("tInput"), result = $("tFeedback"), send = $("tSend"), self = $("tSelf");
    mic = mountTutorMic($("tMic"),null,input,() => voiceMode);
    function readAloud(text) {
      if (!voiceMode || mic?.playing() || !result.isConnected) return;
      mic?.silence();
      say(text,"en-US",rate(),() => {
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
      result.replaceChildren();
    }
    input.oninput = () => {
      // Once the model has been revealed, a revised answer is supported practice.
      if ($("tSolo")) helped = true;
      resetReply();
    };
    function showHelp(example) {
      helped = true;
      $("tHelp").hidden = false;
      $("tHelp").innerHTML = example ?
        `<p lang="en">${esc(turn.example)}</p>${sound(turn.example,"Nghe mẫu",0.75)}` :
        `<p>${esc(turn.task)}</p><b lang="en">${esc(starter)} …</b>`;
      if (daily && !current().work.help) return save(s => { s.work.help = true; });
    }
    on("tHint",() => showHelp(false));
    on("tExample",() => showHelp(true));
    async function finishTurn(mark,ai,followUp) {
      if (mark === 2 && helped) mark = 1;
      await save(s => {
        plan.record(s,i,step,mark,issue || (mark < 2 ? "fluency" : ""),ai);
        if (daily) {
          if (apply) delete s.work;
          else s.work = {i,step:"use",help:false,miss:0};
        }
      });
      if (apply) complete(i,mark,followUp);
      else chat(i,"use",daily);
    }
    function retry() {
      helped = true;
      retrying = true;
      resetReply();
      input.focus();
      if (daily && !current().work.help) return save(s => { s.work.help = true; });
    }
    function offerPractice() {
      result.innerHTML = `<div class="t-bubble">
        <p>Đối chiếu ý em vừa nói với một cách trả lời. Cách diễn đạt có thể khác.</p>
        <p class="t-sample" lang="en">${esc(turn.example)}</p>${sound(turn.example,"Nghe mẫu",0.78)}
        <p>${esc(turn.task)}</p>
        <div class="t-row">${button("tSolo",helped ? "Đã nói với gợi ý" : "Em đã tự nói được",true)}
          ${button("tRetry","Thử nói lại")}${button("tNeed","Cần luyện thêm")}</div></div>`;
      on("tSolo",() => finishTurn(2,false));
      on("tNeed",() => finishTurn(0,false));
      on("tRetry",retry);
      result.scrollIntoView({block:"nearest"});
    }
    self.onclick = () => {
      resetReply();
      offerPractice();
    };
    send.onclick = async () => {
      const studentAnswer = input.value.trim();
      if (!studentAnswer || request) return;
      if (/https?:|www\.|[\w.]+@\w|(?:\d[\s().+-]*){7}/i.test(studentAnswer)) {
        result.textContent = "Hãy bỏ thông tin liên lạc hoặc địa chỉ trang web trước khi gửi nhé.";
        return;
      }
      if (mic?.playing()) {
        result.textContent = "Em dừng thu rồi kiểm tra lại câu trả lời nhé.";
        return;
      }
      const owner = profile.id, controller = request = new AbortController();
      const valid = () => request === controller && result.isConnected && profile.id === owner && input.value.trim() === studentAnswer;
      send.disabled = true;
      send.textContent = "Đang chờ gia sư…";
      result.textContent = "Đang chờ AI. Em có thể chọn Tự đối chiếu để học tiếp ngay.";
      try {
        const reply = await K12Assessment.tutorFeedback({
          grade, ...turn, support: modes[level], retry:retrying, practiceFocus:issues[issue || lastIssue],
          extend:apply && !extra, studentAnswer
        },controller);
        if (!valid() || controller.signal.aborted) return;
        const ok = reply.verdict === "meets";
        if (!ok) { issue = reply.focus; helped = retrying = true; }
        result.innerHTML = `<div class="t-bubble"><div class="t-kicker">${ok ? "Đã đủ ý" : "Thử thêm một lượt nhé"}</div>
          <p class="t-sample" lang="en">${esc(reply.reply)}</p>${sound(reply.reply,"Nghe lời đáp")}
          <p>${esc(reply.feedback)}</p><p>${esc(reply.nextStep)}</p>
          <div class="t-row">${button("tAdvance",ok ? apply ? "Tổng kết" : "Đổi tình huống →" : "Ghi lại để ôn sau",ok)}
          ${button("tRetry","Thử trả lời lại",!ok)}</div></div>`;
        on("tAdvance",() => finishTurn(ok ? 2 : 0,true,reply.followUp));
        on("tRetry",retry);
        readAloud(reply.reply);
        result.scrollIntoView({block:"nearest"});
        if (!ok && daily && !current().work.help) perform(() => save(s => { s.work.help = true; }),result);
      } catch (error) {
        if (valid()) result.textContent = (controller.signal.aborted ? "Đã dừng nhận xét." : error.message) +
          " Em có thể tự đối chiếu hoặc thử gửi lại.";
      } finally {
        if (request === controller) {
          request = null;
          send.disabled = !input.value.trim();
          send.textContent = "Gửi lại cho gia sư AI";
        }
      }
    };
  }
  function complete(i,mark,followUp) {
    const a = activity(grade,i);
    page("today","Em đã luyện xong!",`<div class="t-welcome">${mascot}<div>
      <h2>${lessonTitle(i)}</h2><p>${mark === 2 ? "Em đã tự trả lời khi nhiệm vụ thay đổi." :
        "Hãy thử nói lại câu mới vào buổi sau nhé."}</p></div></div>
      ${followUp ? `<div class="t-quote"><b>Gia sư AI hỏi thêm</b><p lang="en">${esc(followUp.prompt)}</p>
        ${button("tExtra","Nói thêm một lượt",true)}</div>` : ""}
      <p>Đã ghi vào sổ tay · ${when(current().cards[i].due)}</p>
      <div class="t-quote"><strong lang="en">${esc(a.clue[0])}</strong><p>${esc(a.clue[1])}</p>${sound(a.clue[0])}</div>
      <div class="t-row">${button("tAgain","Xem buổi học tiếp",true)}${button("tProgress","Xem tiến bộ")}${button("tHome","Về trang học")}</div>`);
    on("tAgain",today);
    on("tExtra",() => chat(i,"use",false,{...followUp, situation:followUp.prompt}));
    on("tProgress",report);
    on("tHome",showHome);
  }

  function when(due) {
    const delta = due - plan.day();
    if (delta <= 0) return "Đến lịch ôn";
    return delta === 1 ? "Ôn ngày mai" : "Ôn sau " + delta + " ngày";
  }
  function book() {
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
    const last = index === keys.length-1;
    page(daily ? "today" : "book","Ôn trước khi xem nghĩa",`
      ${progress(index+1,keys.length)}<p>Nhớ lại nghĩa của cụm này rồi nói một câu có dùng cụm đó nhé.</p>
      <div class="t-bubble"><p class="t-sample" lang="en">${esc(a.clue[0])}</p>
        <div class="t-row">${sound(a.clue[0],"Nghe chậm",0.68)}${button("tReveal","Xem nghĩa",true)}</div>
      </div>
      <div id="tAnswer" hidden>
        <h2>${esc(a.clue[1])}</h2><p>Dễ nhầm với <span lang="en">${esc(a.contrast[0])}</span> · ${esc(a.contrast[1])}</p>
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
      $("tAnswer").hidden = true;
      if ($("tJump")) $("tJump").hidden = true;
      $("tReviewDone").innerHTML = `<p>${when(current().cards[i].due)}</p>${button("tMore",!last ? "Cụm tiếp theo" : daily ? "Bắt đầu bài học" : "Về sổ tay",true)}`;
      on("tMore",last ? daily ? start : book : () => review(keys,daily,index+1));
      $("tMore").focus();
    }
    on("tKnow",() => answerCard(true));
    on("tForget",() => answerCard(false));
  }
  function report() {
    const s = current(), r = plan.report(s), due = plan.due(s);
    const end = new Date(), start = new Date(end);
    start.setDate(end.getDate()-6);
    const dates = start.toLocaleDateString("vi-VN") + " – " + end.toLocaleDateString("vi-VN");
    const ratio = row => row.total ? row.solo+"/"+row.total : "Chưa có lượt";
    const advice = {
      meaning:"Đọc lại một câu ngắn. Hỏi em từ nào cho biết thời gian, người hoặc địa điểm rồi mới mở nghĩa.",
      words:"Mời em giải thích một cụm trong sổ tay, sau đó đổi một từ và hỏi nghĩa thay đổi thế nào.",
      grammar:"Cùng em tìm chủ ngữ và động từ trong câu mẫu. Đổi người nói rồi thử nói lại.",
      fluency:"Cho em nghe một cụm đầu, che mẫu và đợi em nối tiếp bằng lời của mình.",
    };
    page("report","Tiến bộ trong 7 ngày",`
      <p class="t-student"><strong>${esc(profile.name)} · Lớp ${grade}</strong> · ${dates}</p>
      <div class="t-numbers">${[[r.days,"ngày luyện"],[r.topics.length,"bài đã luyện"],[due.length,"cụm đến hạn"]].map(([n,l]) =>
        `<div><strong>${n}</strong><span>${l}</span></div>`).join("")}</div>
      <h2>Lượt tự làm / tổng số lượt</h2>
      <table><thead><tr><th>Hoạt động</th><th>7 ngày qua</th><th>7 ngày trước</th></tr></thead>
        <tbody>${r.stats.map(row => `<tr><th>${skills[row.kind]}</th><td>${ratio(row)}</td><td>${ratio(row.previous)}</td></tr>`).join("")}</tbody>
      </table>
      <p class="muted small">Chỉ tính hoạt động trong góc gia sư. Có ${r.ai} lượt dùng nhận xét AI. Các lượt nói và nhớ từ có phần tự đánh giá. Chỉ tính tự nghe khi em đã bấm nghe, chọn đúng lần đầu và chưa mở lời nghe. Trả lời sau gợi ý hoặc thử lại được tính là có hỗ trợ.</p>
      <div class="t-bubble"><h2>Cùng gia đình và giáo viên</h2>
        ${r.topics.length ? "<p>Bài luyện gần nhất · "+lessonTitle(r.topics[0])+"</p>" : ""}
        ${r.focus ? `<p>Em cần giúp về <strong>${issues[r.focus]}</strong> trong ${r.needs[r.focus]} lượt.</p>
          <p>${advice[r.focus]}</p>${r.needs[r.focus] >= 3 ? "<p><b>Nên cùng giáo viên xem lại phần này.</b> Thử một câu dễ hơn để tìm chỗ em vướng.</p>" : ""}` :
          "<p>Sau buổi học, đổi một chi tiết nhỏ rồi mời em trả lời mà không nhìn mẫu.</p>"}
        <a href="../docs/Phieu-Tieng-Anh.html" target="_blank" rel="noopener">Mở phiếu học thử theo khối</a>
      </div>
      ${r.topics.length ? `<details><summary>Các bài đã luyện tuần này</summary>${r.topics.map(i=>
        `<p>Bài ${i+1} · ${lessonTitle(i)}<br><span lang="en">${esc(activity(grade,i).clue[0])}</span></p>`).join("")}</details>` : ""}
      <div class="t-section"><h2>Làm quen ban đầu</h2><p>${initialSummary(s)}</p>
        <p>Mức hỗ trợ hiện tại · ${modes[plan.level(s)]}</p>
        <div class="t-row">${button("tRetake",s.base.length === 5 ? "Làm lại 5 lượt" : "Tiếp tục làm quen")}${button("tPrint","In báo cáo")}</div>
        <div id="tConfirm"></div>
      </div>`);
    on("tPrint",() => window.print());
    on("tRetake",() => {
      if (s.base.length < 5) return diagnostic();
      $("tConfirm").innerHTML = '<p>Làm lại sẽ thay kết quả làm quen. Sổ tay và lịch sử học vẫn được giữ.</p>'+button("tRedo","Bắt đầu lại");
      on("tRedo",async () => { await save(st => { st.base = []; }); diagnostic(); });
    });
  }
  return { invite, open, pause, leave };
})();
