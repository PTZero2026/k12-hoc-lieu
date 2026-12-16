"use strict";

// Adapted from the lesson-stage template (MIT, see LICENSE). The diagram is
// reflowed as HTML nodes and SVG connectors, so both ends fit on a phone.
const K12Stage = (() => {
  function el(tag, name, text) {
    const node = document.createElement(tag);
    if (name) node.className = "ls-" + name;
    if (text) node.textContent = text;
    return node;
  }

  function action(label, name, click) {
    const b = el("button", name, label);
    b.type = "button";
    b.onclick = click;
    return b;
  }

  function shuffle(values) {
    const list = [...values];
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  // Keep complete words on either side of a change, even if the two
  // expressions differ in length, punctuation or capitalisation.
  function change(text, other) {
    const a = text.split(/\s+/), b = other.split(/\s+/);
    const word = s => s.toLowerCase().replace(/[.,!?;:“”]+$/u, "");
    let start = 0, end = 0;
    const count = Math.min(a.length, b.length);
    while (start < count && word(a[start]) === word(b[start])) start++;
    while (start + end < count && word(a.at(-1-end)) === word(b.at(-1-end))) end++;
    return a.slice(start, a.length - end).join(" ");
  }

  function mark(node, text, focus) {
    const at = focus ? text.lastIndexOf(focus) : -1;
    if (at < 0) node.textContent = text;
    else node.append(text.slice(0, at), el("mark", "", focus), text.slice(at + focus.length));
  }

  function button(lesson, prepare, picture) {
    const b = action("", "open", () => {
      if (prepare?.() !== false) open(lesson, b, picture);
    });
    b.setAttribute("aria-haspopup", "dialog");
    b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="13" height="10" rx="2"/><path d="M6 17v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2"/><path d="m7 6 4 2-4 2Z"/></svg>';
    b.append(el("span", "", "Học từng bước"), el("small", "", lesson.d));
    return b;
  }

  function open(lesson, trigger, picture) {
    const dialog = el("dialog", "dialog");
    dialog.setAttribute("aria-labelledby", "ls-title");
    dialog.dataset.subject = lesson.subject;
    dialog.innerHTML = `
      <div class="ls-top">
        <div><small></small><h2 id="ls-title"></h2></div>
        <button type="button" class="ls-close" aria-label="Đóng và trở về bài">×</button>
      </div>
      <nav class="ls-track" aria-label="Các bước minh họa"></nav>
      <div class="ls-main">
        <div class="ls-board">
          <div class="ls-tools">
            <button type="button" class="ls-read">Nghe hướng dẫn</button>
            <button type="button" class="ls-pause">Dừng hình</button>
          </div>
          <div class="ls-scene"></div>
          <div class="ls-audio" role="status"></div>
        </div>
        <div class="ls-card">
          <div class="ls-index"></div>
          <h3 tabindex="-1"></h3>
          <div class="ls-body"></div>
          <div class="ls-activity"></div>
          <div class="ls-feedback" role="status"></div>
          <div class="ls-key"></div>
        </div>
      </div>
      <div class="ls-footer">
        <button type="button" class="ls-prev">← Lùi lại</button>
        <button type="button" class="ls-reset">Làm lại</button>
        <button type="button" class="ls-next"></button>
      </div>`;
    const get = selector => dialog.querySelector(selector);
    const scene = get(".ls-scene"), activity = get(".ls-activity"), feedback = get(".ls-feedback");
    const prev = get(".ls-prev"), next = get(".ls-next"), pause = get(".ls-pause");
    const title = get("h3"), soundStatus = get(".ls-audio");
    const { s: steps, n: nodes, young } = lesson;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0, speech, state = [];
    const buttons = steps.map((s, i) => {
      const b = action("", "dot", () => go(i));
      b.append(el("b", "", String(i + 1)), el("span", "", s.s));
      b.setAttribute("aria-label", "Bước " + (i+1) + ". " + s.s);
      return b;
    });
    get(".ls-track").append(...buttons);
    get(".ls-top small").textContent = lesson.d + " · Không tính điểm";
    get("h2").textContent = lesson.t;

    function stop() {
      if (speech) {
        speech = null;
        window.speechSynthesis?.cancel();
      }
      soundStatus.textContent = "";
    }
    function say(text, lang, slow = false) {
      stop();
      const fail = () => {
        soundStatus.textContent = young ? "Máy chưa đọc được. Con nhờ người lớn đọc cùng nhé." :
          "Máy chưa phát được tiếng. Em có thể xem chữ trên thẻ.";
      };
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return fail();
      try {
        const directions = { "↑": "lên", "→": "phải", "↓": "xuống", "←": "trái" };
        const spoken = lang === "en" ? text : text.replace(/[↑→↓←]/g, c => " " + directions[c] + " ");
        const u = new SpeechSynthesisUtterance(spoken);
        u.lang = lang === "en" ? "en-US" : "vi-VN";
        u.rate = slow ? 0.67 : young ? 0.8 : 0.9;
        u.onerror = e => {
          if (speech === u && !["canceled", "interrupted"].includes(e.error)) fail();
        };
        speech = u;
        speechSynthesis.speak(u);
      } catch { fail(); }
    }

    // on/e are inherited using the Lesson Stage course format. Resolve once so
    // jumps and revisits give the same diagram as sequential navigation.
    let on = Object.keys(nodes), edges = [];
    const frames = steps.map(s => {
      if ("on" in s) on = s.on || Object.keys(nodes);
      if (s.e) edges = s.e;
      return { ...s, on, e: edges, f: s.f || [] };
    });

    function nodeCard(id, frame, current) {
      const node = nodes[id], isAnswer = frame.ask?.node === id;
      const box = el("div", "node");
      box.dataset.kind = node.k;
      const label = el("small", "", node.l);
      const value = el("div", "value");
      box.append(label, value);
      if (isAnswer) {
        value.textContent = current.answer || "?";
        box.dataset.result = current.answer ? (current.answer === node.text ? "right" : "retry") : "pending";
        return box;
      }
      let text = node.text, focus = node.mark;
      if (frame.compare) {
        const peer = nodes[id === "a" ? "b" : id === "b" ? "a" : id === "x" ? "y" : "x"];
        focus = change(text, peer.text);
      }
      if (frame.phrases) {
        const parts = frame.phrases;
        if (id === "vi") {
          const part = Math.min(current.count, parts.length - 1);
          label.textContent = "Ý " + (part + 1) + " / " + parts.length;
          text = parts[part][1];
        } else {
          label.textContent = "Đã ghép " + current.count + " / " + parts.length;
          text = parts.slice(0, current.count).map(p => p[0]).join(" ") || "…";
        }
      }
      if (node.art && picture && !current.hideMeanings) {
        const art = el("div", "art");
        art.setAttribute("aria-hidden", "true");
        art.innerHTML = picture(node.art);
        value.before(art);
      }
      if (/^[● ]+$/.test(text)) {
        K12Figures.count(value, text, current, id);
      } else {
        mark(value, text, focus);
      }
      if (node.figure?.start != null)
        K12Figures.grid(box, node.figure, text, current, id, !frame.ask);
      if (node.figure?.temperatures && (!frame.ask || current.answer))
        K12Figures.plot(box, node.figure, nodes[id === "a" ? "b" : "a"].figure);
      if (frame.compare && current.hideMeanings && !node.lang) value.textContent = "?";
      if (node.lang) value.lang = node.lang;
      const tools = el("div", "controls");
      if (node.lang && (!frame.phrases || current.count)) {
        const listen = action("Nghe", "listen", () => say(text, "en"));
        listen.setAttribute("aria-label", "Nghe " + node.l.toLowerCase());
        tools.append(listen);
        if (!frame.compare) tools.append(action("Nghe chậm", "listen", () => say(text, "en", true)));
      }
      if (node.cover && !frame.phrases) {
        const reveal = action("", "show", () => {
          current.open = !current.open;
          sync();
        });
        function sync() {
          value.hidden = !current.open;
          reveal.textContent = current.open ? "Che lại" : node.cover;
          reveal.setAttribute("aria-expanded", String(!!current.open));
        }
        sync();
        tools.append(reveal);
      }
      if (tools.childElementCount) box.append(tools);
      return box;
    }

    function draw(frame, current) {
      scene.replaceChildren();
      for (const [a, b] of frame.e) {
        if (!frame.on.includes(a) || !frame.on.includes(b)) continue;
        const row = el("div", "lane");
        const arrow = el("div", "arrow");
        arrow.setAttribute("aria-hidden", "true");
        arrow.innerHTML = '<svg width="12" height="16" viewBox="0 0 12 16"><path d="M1 1 11 8 1 15" fill="currentColor"/></svg>';
        const flow = frame.f.find(([from, to]) => from === a && to === b);
        if (flow) {
          arrow.dataset.flow = flow[2];
          arrow.style.setProperty("--delay", (flow[3] || 0) + "s");
        }
        if (frame.ask && current.answer)
          arrow.dataset.flow = current.answer === nodes[b].text ? "res" : "err";
        row.append(nodeCard(a, frame, current), arrow, nodeCard(b, frame, current));
        scene.append(row);
      }
      pause.hidden = motion.matches || !frame.f.length;
    }

    function message(text, result) {
      feedback.dataset.result = result;
      feedback.textContent = text;
    }

    function showFeedback() {
      // The footer stays available on phones. Keep the explanation above it.
      const hidden = feedback.getBoundingClientRect().bottom - get(".ls-footer").getBoundingClientRect().top;
      if (hidden > 0) dialog.scrollTop += hidden + 12;
    }

    function choices(frame, current) {
      const { node, other, why } = frame.ask, correct = nodes[node].text;
      current.options ??= shuffle([correct, other]);
      const answer = value => {
        current.answer = value;
        for (const b of activity.children) b.setAttribute("aria-pressed", String(b.textContent === value));
        const ok = value === correct;
        message((ok ? "Đúng rồi. " : "Thử lại nhé. ") + why, ok ? "right" : "retry");
        draw(frame, current);
      };
      for (const text of current.options) {
        const b = action(text, "choice", () => { stop(); answer(text); showFeedback(); });
        b.setAttribute("aria-pressed", "false");
        activity.append(b);
      }
      if (current.answer) answer(current.answer);
    }

    function phrases(frame, current) {
      const parts = frame.phrases;
      activity.replaceChildren();
      if (current.count === parts.length) {
        message("Đã ghép đủ. Nghe cả lời mẫu rồi thử nói lại nhé.", "right");
        return;
      }
      // Show at most three pieces, including the one needed for this turn.
      const later = parts.map((_, i) => i).slice(current.count + 1);
      current.order ??= shuffle([current.count, ...shuffle(later).slice(0, 2)]);
      for (const i of current.order) {
        const b = action(parts[i][0], "phrase", () => {
          stop();
          if (i !== current.count) {
            message("Cụm này có nghĩa là “" + parts[i][1] + "”. Tìm cụm khớp với ý đang hiện nhé.", "retry");
            showFeedback();
            return;
          }
          current.count++;
          current.order = null;
          message("Khớp rồi. Ghép tiếp ý sau nhé.", "right");
          draw(frame, current);
          phrases(frame, current);
          (activity.querySelector("button:enabled") || scene.querySelector("button")).focus({preventScroll:true});
          scene.scrollIntoView({ block: "nearest" });
        });
        b.lang = "en";
        b.dataset.part = i;
        activity.append(b);
      }
    }

    function go(i, focus = true) {
      if (i < 0 || i >= frames.length) return;
      stop();
      index = i;
      const frame = frames[i], current = state[i] ??= { count: 0 };
      buttons.forEach((b, n) => {
        if (n === i) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
        b.classList.toggle("ls-past", n < i);
      });
      prev.disabled = !i;
      next.textContent = i + 1 === frames.length ? "Về bài học" : "Tiếp · " + steps[i+1].s + " →";
      get(".ls-index").textContent = "Bước " + (i+1) + " / " + frames.length;
      title.textContent = frame.t;
      get(".ls-body").textContent = frame.b;
      const key = get(".ls-key");
      key.hidden = !frame.k;
      key.textContent = frame.k || "";
      if (frame.compare && lesson.subject !== "english") {
        get(".ls-body").prepend(el("small", "", "Lần đầu"));
        key.prepend(el("small", "", "Lần sau"));
      }
      activity.replaceChildren();
      message("", "");
      draw(frame, current);
      if (frame.ask) choices(frame, current);
      if (frame.phrases) phrases(frame, current);
      if (frame.compare && lesson.subject === "english") {
        const toggle = action("", "toggle", () => {
          stop();
          current.hideMeanings = !current.hideMeanings;
          draw(frame, current);
          sync();
        });
        function sync() {
          toggle.textContent = current.hideMeanings ? "Hiện nghĩa" : "Che nghĩa";
          toggle.setAttribute("aria-pressed", String(!!current.hideMeanings));
        }
        sync();
        activity.append(toggle);
      }
      if (focus) title.focus({preventScroll:true});
      dialog.scrollTop = 0;
    }

    get(".ls-read").onclick = () => {
      const lines = [title, ...scene.querySelectorAll(".ls-value:not([hidden]):not([lang])"),
        get(".ls-body"), ...activity.querySelectorAll("button:not([lang])"), feedback, get(".ls-key")];
      // Keep a pause between each visible heading and its explanation.
      const sentences = lines.flatMap(n => n.innerText.split(/\n+/))
        .map(s => s.trim()).filter(s => s && s !== "?")
        .map(s => /[.!?…]$/.test(s) ? s : s + ".");
      say(sentences.join(" "), "vi");
    };
    pause.onclick = () => {
      const paused = dialog.classList.toggle("ls-paused");
      pause.textContent = paused ? "Chạy tiếp" : "Dừng hình";
    };
    get(".ls-reset").onclick = () => { state = []; go(0); };
    get(".ls-close").onclick = () => dialog.close();
    prev.onclick = () => go(index - 1);
    next.onclick = () => index === steps.length - 1 ? dialog.close() : go(index + 1);
    dialog.onkeydown = event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        go(index + (event.key === "ArrowLeft" ? -1 : 1));
      }
    };
    const close = () => dialog.close();
    window.addEventListener("hashchange", close);
    window.addEventListener("pagehide", close);
    dialog.onclose = () => {
      stop();
      window.removeEventListener("hashchange", close);
      window.removeEventListener("pagehide", close);
      dialog.remove();
      if (trigger.isConnected) trigger.focus({ preventScroll:true });
    };
    document.body.append(dialog);
    go(0, false);
    dialog.showModal();
  }
  return { button };
})();
