"use strict";

// Recordings live only inside this turn. Recognition uses the same local model as English Studio.
function mountTutorMic(host, target, input, voiceMode = () => false) {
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
    player.hidden = false;
    read.disabled = false;
  }
  function stop() {
    if (session?.recorder?.state === "recording") session.recorder.stop();
    stopTracks(session?.stream);
    clearTimeout(session?.timer);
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
      } else pause();
      return;
    }
    stopSpeech();
    player.pause();
    const job = session = {};
    record.textContent = "Hủy mở micro";
    read.disabled = true;
    player.hidden = true;
    status.textContent = "Cho phép dùng micro nếu em muốn thu thử.";
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (session !== job || !host.isConnected) return stopTracks(stream);
      job.stream = stream;
      const r = job.recorder = new MediaRecorder(stream);
      const chunks = [];
      r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      r.onerror = () => {
        if (session !== job) return;
        stop();
        status.textContent = "Chưa thu được. Em có thể tự nói rồi đối chiếu.";
      };
      r.onstop = () => {
        if (session !== job) return;
        stop();
        if (!chunks.length) {
          status.textContent = "Bản thu quá ngắn. Thử lại nhé.";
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
      job.timer = setTimeout(() => { if (r.state === "recording") r.stop(); }, 45000);
      record.classList.add("recording");
      record.innerHTML = icon("stop") + "Dừng thu";
      status.textContent = "Đang thu. Nói xong thì bấm Dừng thu.";
    } catch {
      if (job !== session) return;
      stop();
      status.textContent = "Chưa mở được micro. Em vẫn có thể nói trực tiếp hoặc gõ câu trả lời.";
    }
  };
  cancel.onclick = () => pending?.abort();
  read.onclick = async () => {
    if (!clip || session || pending) return;
    const controller = pending = new AbortController();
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
          if (voiceMode() && !input.value.trim()) use.click();
        }
      }
    } catch (err) {
      status.textContent = controller.signal.aborted ? "Đã hủy chép lời." : err.message;
    } finally {
      pending = null;
      read.disabled = record.disabled = false;
      cancel.hidden = true;
      releaseModelLater();
    }
  };
  return { dispose, pause, playing: () => !!session, silence: () => player.pause() };
}
