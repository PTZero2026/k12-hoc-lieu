"use strict";

// Mounted inside one conversation turn. No transcript or answer is kept here.
function mountTutorGuide({grade,i,kind,turn,on,button,sound,orderChoices,remember,focus,history,readTask,point}) {
  const guide = TutorGuides.get(grade,i);
  const {cue,start} = TutorGuides.hints(grade,i,kind,turn);
  const area = document.getElementById("tHelp");
  const byId = id => document.getElementById(id);
  const isClock = grade === 6 && i === 19 && kind === "talk";
  const isFirst = kind === "talk";
  const young = grade < 3;
  const intro = byId("tHelpButtons"), menu = byId("tMoreHelp") || intro;
  const tools = (...buttons) => `<div class="t-row">${buttons.join("")}</div>`;
  const sample = words => `<p class="t-sample" lang="en">${esc(words)}</p>`;
  const label = value => `<p class="t-kicker">${esc(value)}</p>`;
  function show(content) {
    menu.hidden = true;
    area.hidden = false;
    area.innerHTML = content;
    area.focus({preventScroll:true});
    area.scrollIntoView({block:"nearest"});
  }
  function hide() {
    menu.hidden = false;
    if (menu !== intro) menu.open = false;
    area.replaceChildren();
    area.hidden = true;
    stopSpeech();
  }
  function tryAgain() {
    hide();
    focus();
  }
  const success = () => button("tTryNow","Che gợi ý, tự nói",true);
  async function hints(level) {
    stopSpeech();
    await remember(level,level === 1 ? "" : "fluency");
    point?.help(["hint","opener","model"][level-1]);
    const example = level === 3;
    const title = level === 1 ? "Gợi ý về nội dung" : example ? "Một cách nói" :
      start.startsWith("…") ? "Con thêm một từ trước lời nhờ nhé" :
      young && isFirst && guide.opening ? "Con có thể nói thêm vài từ" : "Thử bắt đầu thế này";
    const content = level === 1 ? `<p>${esc(cue)}</p>${readTask(cue,"Nghe gợi ý")}` :
      example ? sample(turn.example) : sample(start);
    show(label(title)+content+tools(
      success(),
      level === 1 ? button("tOpening",young ? "Gợi ý cách nói" : "Gợi ý mở đầu") : "",
      level === 2 ? sound(start.replace("…","").trim(),young ? "Nghe gợi ý" : "Nghe mở đầu",.68) : "",
      level === 2 && isClock ? button("tTimeWords","Tách cụm giờ") : "",
      example ? sound(turn.example,"Nghe mẫu",.75) : button("tExample","Xem câu mẫu")
    ));
    on("tTimeWords",() => {
      show(label("Chọn một cách nói giờ")+sample("eight / forty-five")+sound("eight forty-five","Nghe giờ và phút",.68)+
        sample("a quarter to nine")+sound("a quarter to nine","Nghe cách nói khác",.68)+
        tools(success(),button("tExample","Xem câu mẫu")));
      on("tTryNow",tryAgain);
      on("tExample",()=>hints(3));
    });
    on("tOpening",()=>hints(2));
    on("tExample",()=>hints(3));
    on("tTryNow",tryAgain);
  }
  async function probe(index = 0) {
    stopSpeech();
    await remember(1,"");
    point?.help("probe");
    const item = guide.probes[index];
    const clip = index ? turn.situation : guide.clip;
    const title = young ? (index ? "2 / 2 · Thử đoán nhé" : "1 / 2 · Nghe và chạm") :
      index ? "2 / 2 · Ghép các chi tiết" : "1 / 2 · Nghe lại một ý";
    show(label(title)+`<p lang="en">${esc(clip)}</p>${sound(clip,"Nghe chậm",.68)}
      <h2>${esc(item.question)}</h2>${readTask(item.question,"Nghe câu hỏi")}
      ${orderChoices(item.choices,item.art)}
      ${tools(button("tUnsure",young ? "Con chưa chắc" : "Em chưa chắc"),button("tSayIt",young ? "Giúp con nói" : "Em hiểu rồi, giúp em nói"))}`);
    on("tUnsure",()=>respond(index,false));
    on("tSayIt",()=>hints(2));
    for (const b of area.querySelectorAll("[data-pick]")) {
      b.onclick = () => perform(()=>respond(index,b.dataset.pick === "0"),b);
    }
  }
  async function respond(index,ok) {
    stopSpeech();
    const item = guide.probes[index];
    if (!ok) await remember(1,index ? "reason" : "meaning");
    point?.checked("probe",ok);
    if (index && isClock && !ok) return clock();
    if (!index && ok) return probe(1);
    show(label(young ? (ok ? "Con chọn đúng rồi!" : "Cùng Cú xem lại nhé") :
      ok ? "Em đã ghép đúng ý" : index ? "Cùng suy luận" : "Hiểu cụm từ")+
      `<p>${esc(item.why)}</p>${readTask(item.why,"Nghe giải thích")}`+(ok ? `<p><strong>${esc(item.choices[0])}</strong></p>` : "")+
      tools(ok ? success() : button("tProbeAgain","Thử chọn lại",true),
        !index ? button("tGoReason",young ? "Chơi tiếp" : "Sang ý thứ hai") :
          button("tSayIt",young ? "Giúp con nói" : "Giúp em mở lời")));
    on("tProbeAgain",()=>probe(index));
    on("tGoReason",()=>probe(1));
    on("tSayIt",()=>hints(2));
    on("tTryNow",tryAgain);
  }
  function clock() {
    const marks = Array.from({length:12},(_,j)=>{
      const a = j*Math.PI/6;
      return `<text text-anchor="middle" x="${80+54*Math.sin(a)}" y="${85-54*Math.cos(a)}">${j||12}</text>`;
    }).join("");
    show(label("Lùi từ giờ bóng lăn")+
      `<p>${esc(guide.probes[1].why)}</p>
      <div class="t-clock">
        <svg viewBox="0 0 160 160" fill="#143c35" aria-hidden="true" font-size="14" font-weight="700">
          <circle cx="80" cy="80" r="74" fill="#fffef9" stroke="#155d52" stroke-width="5"/>
          <path d="M80 12A68 68 0 0 0 12 80" fill="none" stroke="#e8a449" stroke-width="6"/>
          ${marks}<g stroke-linecap="round">
            <line id="tHour" x1="80" x2="80" y1="80" y2="45" stroke="#184941" stroke-width="7"/>
            <line id="tMinute" x1="80" x2="80" y1="80" y2="33" stroke="#ba5611" stroke-width="4"/>
            <circle cx="80" cy="80" r="5"/>
          </g>
        </svg>
        <div><p id="tTime" aria-live="polite" aria-atomic="true"></p>
        ${tools(button("tTick","Lùi 5 phút",true),button("tResetTime","Về 9 giờ"))}</div>
      </div><div id="tClockDone" hidden>${tools(success(),button("tSayIt","Giúp em nói giờ"))}</div>`);
    let minutes = 0;
    function update() {
      byId("tMinute").style.transform = `rotate(${-minutes*6}deg)`;
      byId("tHour").style.transform = `rotate(${-90-minutes/2}deg)`;
      const time = minutes ? "8 giờ " + (60-minutes) : "9 giờ";
      const done = minutes === 15;
      byId("tTime").innerHTML = `<strong>${time}</strong><br>${done ? "Đã lùi đủ 15 phút." : "Còn " + (15-minutes)/5 + " nấc."}`;
      byId("tTick").disabled = done;
      byId("tResetTime").disabled = !minutes;
      byId("tClockDone").hidden = !done;
      if (done) byId("tTryNow").focus();
    }
    on("tTick",()=>{ minutes=Math.min(minutes+5,15); update(); });
    on("tResetTime",()=>{ minutes=0; update(); byId("tTick").focus(); });
    on("tSayIt",()=>hints(2));
    on("tTryNow",tryAgain);
    update();
  }
  const phrase = history === "fluency" || history === "grammar";
  intro.innerHTML = tools(isFirst ? button("tProbe",young ? "Chơi đoán tranh" : "Cùng gỡ vướng") : "",
    button("tHint","Gợi ý từng bước"), phrase ? button("tPhrase","Giúp em mở lời") : "");
  on("tProbe",()=>probe());
  on("tHint",()=>hints(1));
  on("tPhrase",()=>hints(2));
  return {hide,probe,hints};
}
