"use strict";

// The call is scoped to this mounted conversation. No transcript, recording,
// permission choice or generated text is saved in the profile.
function mountTutorConversation({grade,i,metrics,current,save,button,readTask,sound,progress,coachPanel,coach,on,done,back,mission=false}) {
  const host = $("tConversation"), story = mission ? TutorMissions : TutorDialogue, young = grade < 3;
  const owner = profile.id, length = story.count(grade,i);
  const row = (...parts)=>'<div class="t-row">'+parts.join("")+'</div>';
  const script = line=>'<p class="t-sample" lang="en">'+esc(line)+'</p>';
  const draft = ()=>mission ? current().missions?.[i] : current().dialogues?.[i];
  const resumeFinal=mission && draft()?.marks.length===length-1;
  let active=false, mic, request, watchdog, disposed=false;
  const here = ()=>!disposed && host.isConnected && profile.id===owner;
  const running = ()=>active && here() && !document.hidden;
  function cancel() {
    request?.abort();
    request=null;
    if (here() && $("tdSend")) $("tdSend").disabled=!$("tdInput").value.trim();
  }
  function interrupt(message) {
    active=false;
    clearTimeout(watchdog);
    stopSpeech();
    mic?.pause();
    if (!here()) return;
    $("tdLive").hidden=true;
    $("tdOptions").hidden=false;
    $("tdNote").textContent=message || "Đã dừng trò chuyện bằng giọng nói. Em có thể nói lại, tự đối chiếu hoặc gõ.";
  }
  function pause() {
    if (active) interrupt();
    else mic?.pause();
    if (request && here()) $("tdReply").textContent="Đã dừng nhận xét. Em có thể thử lại.";
    cancel();
  }
  function dispose() {
    disposed=true;
    pause();
    mic?.dispose();
    stopSpeech();
  }
  function speak(line,after,lang="en-US") {
    if (!running()) return;
    clearTimeout(watchdog);
    const point=metrics?.current;
    const failed=()=>{
      if (running()) point?.error("audio");
      interrupt("Chưa phát được giọng đọc. Em có thể xem lời hoặc nhờ người lớn đọc cùng.");
    };
    watchdog=setTimeout(failed,40000);
    say(line,lang,young ? .78 : .88,failed,null,()=>{
      clearTimeout(watchdog);
      if (running()) after();
    });
  }
  function render() {
    clearTimeout(watchdog);
    cancel();
    mic?.dispose();
    stopSpeech();
    const step=draft(), index=mission ? (step?.marks.length || 0) : step ? step.marks.length+1 : 0;
    const turn=story.turn(grade,i,index,step?.branch), lesson=turn.lesson ?? i;
    const first=!mission && !index, last=index===length-1;
    const point=metrics?.step(first ? "route" : turn.kind,index+1,lesson);
    const branch=!mission && story.turn(grade,i,0).choices[step?.branch];
    const previous=Array.from({length:index},(_,n)=>story.turn(grade,i,n,step.branch));
    const asking=turn.example?.endsWith("?");
    const missionStep=last ? (step?.done || resumeFinal ? "Thử thách đã xem" : "Thay đổi bất ngờ") : "Kết nối bài "+(lesson+1);
    const choices = first ? '<div class="td-choices">'+turn.choices.map((label,b)=>
      '<button id="tdPick'+b+'">'+(young ? pictos({art:turn.art[b]}) : "")+'<span lang="en">'+esc(label)+'</span></button>').join("")+'</div>' : "";
    host.innerHTML=`
      ${progress(index+1,length)}
      ${mission ? `<p class="t-kicker">${missionStep}</p>` : first ? "" : `<div class="td-route">Đã chọn <b lang="en">${esc(branch)}</b></div>`}
      ${previous.length ? `<details><summary>Nghe lại đoạn trước</summary>
        ${previous.map(t=>script(t.prompt)+sound(t.prompt)).join("")}</details>` : ""}
      <div class="t-bubble" tabindex="-1" id="tdLine">
        <span class="t-kicker">${first ? "Chọn hướng trò chuyện" : asking ? "Đến lượt em hỏi" : last ? (mission ? "Sản phẩm của em" : "Lời kết của em") : "Cú nói"}</span>
        ${script(turn.prompt)}<p>${esc(turn.task)}</p>
        ${row(sound(turn.prompt,"Nghe Cú",young ? .76 : .86),sound(turn.prompt,"Nghe chậm",.65),readTask(turn.task))}
      </div>
      <div id="tdLive" class="td-live" hidden>${button("tdStop","Dừng trò chuyện và tắt micro")}</div>
      <p id="tdNote" role="status" class="small"></p>
      ${choices}
      ${first ? "" : row(button("tdSelf",young ? "Con đã nói · Nghe mẫu" : "Đã nói · Tự đối chiếu",true),button("tdHint","Gợi ý mở đầu"))+coachPanel()}
      <div id="tdReply" tabindex="-1" aria-live="polite"></div>
      <details id="tdOptions"><summary>${young ? "Cùng người lớn · " : ""}Trò chuyện bằng giọng nói</summary>
        <p class="small">Cú tự đọc từng câu rồi mở micro khi đến lượt em. Dừng nói một chút để máy chép trên thiết bị. Nếu khớp lựa chọn hoặc mẫu, Cú chuyển lượt. Có thể dừng bất cứ lúc nào.</p>
        <p class="small">Lần đầu có thể cần mạng để tải bộ nhận dạng. Không tự gửi cho AI. Bản thu và lời chép chỉ ở lượt này.</p>
        ${button("tdCall","Bật micro cho cuộc trò chuyện này")}
      </details>
      <details id="tdRecorder"><summary>${young ? "Cùng người lớn · " : ""}Thu thử một câu</summary><div id="tdMic"></div></details>
      <details id="tdText" ${young ? "" : "open"}><summary>${young ? "Cùng người lớn · " : ""}Gõ hoặc sửa lời chép</summary>
        <label class="formrow">Lời của em<textarea id="tdInput" rows="2" maxlength="600" lang="en"></textarea></label>
        ${row(button("tdLocal",first ? "Dùng lựa chọn này" : "So với mẫu trên máy"))}
        ${first ? "" : `<p class="small">Chỉ khi bấm gửi, AI nhận chữ trong ô, lớp, ngữ cảnh bài và mức hỗ trợ. Đừng nhập thông tin riêng tư.</p>${button("tdSend","Gửi câu này cho AI")}`}
      </details>
      ${row(button("tdExit",mission ? "Để sau · Về Nhiệm vụ" : "Để sau · Về Giao tiếp"))}`;
    const line=$("tdLine"), input=$("tdInput"), reply=$("tdReply"), send=$("tdSend");
    const note=$("tdNote"), mode=$("tdOptions"), tools=$("tdText");
    let revision=0;
    const valid=()=>here() && line.isConnected;
    const trial=()=>({aid:draft()?.aid || 0,issue:draft()?.issue || "",seen:resumeFinal});
    function present(html) {
      reply.innerHTML='<div class="t-quote">'+html+'</div>';
      reply.focus({preventScroll:true});
      reply.scrollIntoView({block:"nearest"});
    }
    function reset() {
      revision++;
      cancel();
      reply.replaceChildren();
      if (active) interrupt();
      if (send) send.disabled=!input.value.trim();
      $("tdLocal").disabled=!input.value.trim();
    }
    input.oninput=reset;
    $("tdLocal").disabled=true;
    if (send) send.disabled=true;
    on("tdExit",back);
    async function pick(b,source="choice") {
      await save(st=>story.choose(st,i,b));
      point?.result("completed",source);
      render();
    }
    async function advance(before,mark,source,followUp) {
      let summary;
      await save(st=>{summary=story.finish(st,grade,i,before,mark,source);});
      if (summary) {
        point?.finish();
        const readEnding=running();
        done(summary,followUp);
        if (readEnding) say(young ? "Goodbye! See you soon!" : "Thanks for talking with me!", "en-US",.83);
      } else render();
    }
    function askAgain(retry=true) {
      if (retry) point?.retry();
      if (active) interrupt();
      reset();
      input.value="";
      $("tdLocal").disabled=true;
      if (send) send.disabled=true;
      line.focus();
      if (young) line.querySelector("[data-say]").click();
    }
    async function compare() {
      if (mic.playing()) {
        note.textContent="Dừng thu trước khi xem mẫu nhé.";
        return;
      }
      reset();
      const before=trial(), rev=revision;
      await save(st=>story.assist(st,i,3));
      if (rev!==revision || !valid()) return;
      present(`<h2>${young ? "Con nói được chưa?" : "Em đã nói đủ ý chưa?"}</h2>
        <p>${esc(turn.task)} Có thể nói khác mẫu.</p>${script(turn.example)}${sound(turn.example,"Nghe mẫu",.76)}
        <label class="check t-observe"><input id="tdAdult" type="checkbox">Người lớn đã nghe và xác nhận</label>
        ${row(button("tdYes",before.aid ? "Đã nói với gợi ý" : "Đã tự nói",true),button("tdRetry","Nói lại"),button("tdNeed","Còn cần giúp"))}`);
      const confirm=mark=>advance(before,mark,$("tdAdult").checked ? "adult" : "self");
      on("tdYes",()=>confirm(2));
      on("tdNeed",()=>confirm(0));
      on("tdRetry",askAgain);
      if (young) reply.querySelector("[data-say]").click();
    }
    async function local(value) {
      const route=first ? story.route(turn,value) : -1;
      if (first && route>=0) return pick(route,"local");
      if (!first && TutorDialogue.matches(turn,value)) return advance(trial(),2,"local");
      const message=first ? "Cú chưa rõ lựa chọn. Nói một ý hoặc chạm vào một ô nhé." :
        young ? "Máy có thể nghe nhầm. Con nói lại hoặc nghe mẫu nhé." : "Lời chép khác mẫu nhưng vẫn có thể đúng. Em kiểm tra lại nhé.";
      interrupt();
      note.textContent="";
      mode.open=false;
      tools.open=!young;
      $("tdLocal").disabled=false;
      if (send) send.disabled=false;
      present('<p>'+message+'</p><p lang="en">'+esc(value)+'</p>'+row(first ? "" : button("tdCompare","Tự đối chiếu",true),button("tdRetry","Thử lại")));
      on("tdRetry",askAgain);
      on("tdCompare",compare);
      if (young) say(message,"vi-VN",.86);
    }
    on("tdPick0",()=>pick(0));
    on("tdPick1",()=>pick(1));
    on("tdLocal",()=>local(input.value.trim()));
    on("tdSelf",compare);
    on("tdHint",async()=>{
      reset();
      const {start,spoken}=TutorGuides.hints(grade,lesson,turn.kind,turn);
      await save(st=>story.assist(st,i,2,"fluency"));
      point?.help("opener");
      const hint=spoken ? sound(spoken,"Nghe gợi ý",.84,"vi-VN") : sound(start.replace("…",""),"Nghe cụm đầu",.7);
      present(script(start)+(spoken ? "<p>"+esc(spoken)+"</p>" : "")+row(hint,button("tdRetry","Che gợi ý")));
      on("tdRetry",()=>askAgain(false));
    });
    if (!first) coach(lesson,turn.kind,turn,(n,issue)=>{
      reset();
      return save(st=>{
        story.assist(st,i,n,issue);
        if (!mission || (!resumeFinal && !st.missions[i].done)) TutorPlan.noteHelp(st,lesson,turn.kind,issue);
      });
    },()=>line.focus());
    if ($("tLost")) $("tLost").addEventListener("click",()=>{pause();reset();});
    if (send) send.onclick=()=>{
      const value=input.value.trim();
      if (active || mic.playing() || request || !value) return;
      if (/https?:|www\.|[\w.]+@\w|(?:\d[\s().+-]*){7}/i.test(value)) {
        reply.textContent="Em hãy bỏ thông tin liên lạc và địa chỉ trang web.";
        return;
      }
      void perform(()=>{
        if (input.value.trim()!==value || !valid() || request) return;
        reset();
        const rev=revision, controller=request=new AbortController();
        const ok=()=>valid() && rev===revision && request===controller && !controller.signal.aborted;
        send.disabled=true;
        reply.textContent="Đang chờ AI. Em cũng có thể tự đối chiếu.";
        const before=trial();
        const data={...turn,grade,kind:asking ? "ask" : "talk",
          support:before.aid ? "Hỗ trợ từng bước" : "Luyện vừa sức",retry:!!before.aid,
          studentAnswer:value,extend:last && !mission};
        void K12Assessment.tutorFeedback(data,controller).then(result=>perform(async()=>{
          if (!ok()) return;
          const meets=result.verdict==="meets";
          await save(st=>story.assist(st,i,1,result.focus));
          if (!ok()) return;
          present(script(result.reply)+sound(result.reply,"Nghe lời đáp")+
            "<p>"+esc(result.feedback)+"</p><p>"+esc(result.nextStep)+"</p>"+
            row(button("tdNext",meets ? last ? "Tổng kết" : "Tiếp tục" : "Ghi lại để luyện sau",meets),button("tdRetry","Thử lại",!meets)));
          on("tdNext",()=>advance({...before,issue:before.issue || result.focus},meets ? 2 : 0,"ai",result.followUp));
          on("tdRetry",askAgain);
        },reply)).catch(error=>{
          if (ok()) point?.error("feedback");
          if (valid() && request===controller) reply.textContent=error.message+" Em có thể tự đối chiếu.";
        }).finally(()=>{
          if (request===controller) cancel();
        });
      },send);
    };
    function heard(value) {
      if (!running() || !valid()) return;
      void perform(async()=>{
        if (!running() || !valid()) return;
        try { await local(value); }
        catch (e) { interrupt(); throw e; }
      },line);
    }
    mic=mountTutorMic($("tdMic"),null,input,running,{active:running,heard,interrupt},point);
    const recorder=$("tdRecorder");
    recorder.ontoggle=()=>{
      if (!recorder.open && valid()) {
        if (active) interrupt();
        else mic.pause();
      }
    };
    function listen() {
      if (!valid() || !running()) return;
      note.textContent="Đến lượt em. Micro tự dừng sau khi em nói.";
      recorder.open=true;
      mic.listen();
    }
    function start() {
      if (document.hidden || mic.playing() || $("tdMic").querySelector("[data-recognize]")?.disabled) return;
      cancel();
      stopSpeech();
      mic.silence();
      active=true;
      $("tdLive").hidden=false;
      mode.hidden=true;
      note.textContent="Cú đang nói. Micro sẽ mở khi Cú đọc xong.";
      line.scrollIntoView({block:"start"});
      speak(turn.prompt,()=>young && !first ? speak(turn.task,listen,"vi-VN") : listen());
    }
    on("tdCall",()=>{
      if (input.value.trim()) {
        note.textContent="Dùng hoặc xóa câu đang gõ trước khi bật micro để Cú không ghi đè nhé.";
        tools.open=true;
        input.focus();
        return;
      }
      reset();
      start();
    });
    // Stopping and leaving must not wait behind a storage transaction.
    $("tdStop").onclick=()=>interrupt();
    if (active) start();
    else if (index) {
      line.focus({preventScroll:true});
      line.scrollIntoView({block:"nearest"});
    }
  }
  render();
  return {pause,dispose,playing:()=>mic?.playing(),silence:()=>{if (active) interrupt();mic?.silence();}};
}
