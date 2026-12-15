"use strict";

// Recordings live only inside this turn. Recognition uses the same local model as English Studio.
function mountTutorMic(host, target, input, voiceMode = () => false, call, point) {
  host.innerHTML = '<div class="t-row"><button data-record>' + icon("mic") + 'Thu thử</button>' +
    '<span class="small muted">Tùy chọn · tối đa 45 giây</span></div>' +
    '<div hidden data-take><audio controls aria-label="Nghe lại giọng của em"></audio>' +
    '<button data-recognize>Chép lời trên thiết bị</button> <button hidden data-cancel>Hủy chép</button>' +
    '<p class="small muted">Lần đầu có thể cần mạng để tải bộ nhận dạng tiếng Anh. Bản thu chỉ ở đây đến khi em chuyển bước.</p></div>' +
    '<p class="small" role="status"></p><div data-heard></div>';
  const find = sel => host.querySelector(sel);
  const record = find("[data-record]"), player = find("audio"), status = find("[role=status]");
  const read = find("[data-recognize]"), cancel = find("[data-cancel]"), heard = find("[data-heard]");
  let session, clip, url, pending;
  const stopTracks = stream => stream?.getTracks().forEach(t => t.stop());
  function idle() {
    record.innerHTML = icon("mic") + (clip ? "Thu lại" : "Thu thử");
    record.classList.remove("recording");
    delete record.dataset.waiting;
    player.hidden = false;
    read.disabled = false;
  }
  function stop() {
    if (session?.recorder?.state === "recording") session.recorder.stop();
    stopTracks(session?.stream);
    clearTimeout(session?.timer);
    session?.release?.();
    session = null;
    idle();
  }
  function pause() {
    if (session) {
      stop();
      status.textContent = "Đã dừng micro. Em có thể thu lại.";
    }
    player.pause();
    pending?.abort();
  }
  function dispose() {
    pause();
    if (url) URL.revokeObjectURL(url);
    player.removeAttribute("src");
    clip = null;
  }
  record.onclick = async () => {
    if (session) {
      if (session.recorder) {
        if (session.recorder.state === "recording") session.recorder.stop();
      } else if (session.auto) call.interrupt();
      else pause();
      return;
    }
    stopSpeech();
    player.pause();
    const job = session = {auto:!!call?.active()};
    record.textContent = "Hủy mở micro";
    record.dataset.waiting="true";
    read.disabled = true;
    player.hidden = true;
    status.textContent = "Cho phép dùng micro nếu em muốn thu thử.";
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (session !== job || !host.isConnected) return stopTracks(stream);
      job.stream = stream;
      const failed = () => {
        if (session !== job) return;
        stop();
        point?.error("microphone");
        status.textContent = "Chưa thu được. Em có thể tự nói rồi đối chiếu.";
        if (job.auto) call.interrupt();
      };
      stream.getAudioTracks().forEach(track=>track.addEventListener("ended",failed,{once:true}));
      const r = job.recorder = new MediaRecorder(stream);
      const chunks = [];
      r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      r.onerror = failed;
      r.onstop = () => {
        if (session !== job) return;
        stop();
        if (!chunks.length) {
          point?.error("silence");
          status.textContent = "Bản thu quá ngắn. Thử lại nhé.";
          if (job.auto) call.interrupt();
          return;
        }
        if (url) URL.revokeObjectURL(url);
        clip = new Blob(chunks, {type:r.mimeType});
        player.src = url = URL.createObjectURL(clip);
        find("[data-take]").hidden = false;
        heard.replaceChildren();
        status.textContent = "Nghe lại giọng của em hoặc chép lời để đối chiếu.";
        idle();
        if (voiceMode()) read.click();
      };
      r.start();
      point?.mic();
      if (job.auto) {
        // Stop after speech followed by a pause. If Web Audio is unavailable
        // the stop button and hard recording limit still work.
        job.release = watchTutorSpeech(stream,()=> {
          if (session === job && r.state === "recording") r.stop();
        },()=> {
          if (session !== job) return;
          stop();
          point?.error("silence");
          call.interrupt("Cú chưa nghe thấy tiếng. Thử lại khi con sẵn sàng nhé.");
        });
      }
      job.timer = setTimeout(() => { if (r.state === "recording") r.stop(); }, 45000);
      delete record.dataset.waiting;
      record.classList.add("recording");
      record.innerHTML = icon("stop") + "Dừng thu";
      status.textContent = job.release ? "Đang nghe. Ngừng nói một chút để chuyển lượt." : "Đang thu. Nói xong thì bấm Dừng thu.";
    } catch {
      if (job !== session) return;
      stop();
      point?.error("microphone");
      status.textContent = "Chưa mở được micro. Em vẫn có thể nói trực tiếp hoặc gõ câu trả lời.";
      if (job.auto) call.interrupt();
    }
  };
  cancel.onclick = () => pending?.abort();
  read.onclick = async () => {
    if (!clip || session || pending) return;
    const controller = pending = new AbortController();
    const auto = call?.active();
    clearTimeout(releaseTimer);
    read.disabled = record.disabled = true;
    cancel.hidden = false;
    status.textContent = "Đang đọc bản thu…";
    try {
      const text = await recognizeEnglish(clip, controller.signal, status);
      if (controller.signal.aborted || !host.isConnected) return;
      heard.innerHTML = '<p>Máy nghe được</p><p lang="en" class="t-quote">' + esc(text) + '</p>';
      if (target) {
        const missing = TutorPlan.wordCheck(target, text);
        status.textContent = missing.length ? "Thử nghe lại những từ máy chưa nhận ra theo đúng thứ tự." :
          "Máy nhận ra các từ theo thứ tự trong mẫu. Em nghe lại nhịp câu nhé.";
        for (const word of new Set(missing)) {
          const b = document.createElement("button");
          b.textContent = word;
          b.lang = "en";
          b.onclick = () => { if (!session) { player.pause(); say(word, "en-US", 0.68); } };
          heard.append(b);
        }
        heard.insertAdjacentHTML("beforeend", '<p class="muted small">Máy có thể nghe nhầm. Kết quả này chỉ so từ, chưa đánh giá cách phát âm.</p>');
      } else {
        status.textContent = "Kiểm tra lại lời máy nghe trước khi dùng.";
        if (input) {
          const use = document.createElement("button");
          use.textContent = "Dùng lời này trong ô trả lời";
          use.onclick = () => {
            input.value = text.slice(0, input.maxLength);
            input.dispatchEvent(new Event("input"));
            input.focus();
          };
          heard.append(use);
          if (auto && call.active()) {
            input.value = text.slice(0,input.maxLength);
            call.heard(input.value);
          } else if (voiceMode() && !input.value.trim()) use.click();
        }
      }
    } catch (err) {
      if (!controller.signal.aborted && host.isConnected) point?.error("recognition");
      status.textContent = controller.signal.aborted ? "Đã hủy chép lời." : err.message;
      if (auto && call.active()) call.interrupt();
    } finally {
      pending = null;
      read.disabled = record.disabled = false;
      cancel.hidden = true;
      releaseModelLater();
    }
  };
  return { dispose, pause, playing: () => !!session, silence: () => player.pause(),
    listen: () => { if (!session && !pending && host.isConnected) record.click(); } };
}

// Measure sound energy only. The audio graph has no output and closes with the take.
function watchTutorSpeech(stream,done,quiet) {
  let context;
  try {
    context = new AudioContext();
    const analyser = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(analyser);
    analyser.fftSize = 2048;
    const frame = new Float32Array(analyser.fftSize);
    const start = performance.now();
    let last = start, voiced = 0, floor = .003;
    const timer = setInterval(()=>{
      if (context.state !== "running") return;
      analyser.getFloatTimeDomainData(frame);
      const volume = Math.sqrt(frame.reduce((sum,x)=>sum+x*x,0)/frame.length);
      const now = performance.now();
      if (volume > Math.max(.009,floor*3)) {
        voiced++;
        last = now;
      } else floor = .9*floor+.1*volume;
      if (voiced>=3 && now-last>=1450) done();
      else if (voiced<3 && now-start>=9500) quiet();
    },60);
    return ()=>{clearInterval(timer); void context.close().catch(()=>{});};
  } catch {
    void context?.close().catch(()=>{});
    return null;
  }
}
