"use strict";

// Small, local manipulatives. Their state lives in the open step only.
const K12Figures = (() => {
  function count(host, text, state, id) {
    const groups = text.trim().split(/ {3,}/);
    const selected = state[id] ??= new Set();
    const status = document.createElement("small");
    status.setAttribute("role", "status");
    let n = 0;
    host.className = "ls-counter";
    for (const group of groups) {
      const pair = document.createElement("span");
      for (const dot of group.match(/●/g)) {
        const i = ++n;
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Chấm thứ " + i);
        const refresh = () => {
          b.setAttribute("aria-pressed", String(selected.has(i)));
          b.textContent = selected.has(i) ? [...selected].indexOf(i) + 1 : dot;
          status.textContent = selected.size ? "Đã đếm " + selected.size : "Chạm từng chấm";
        };
        b.onclick = () => { selected.add(i); refresh(); };
        refresh();
        pair.append(b);
      }
      host.append(pair);
    }
    host.append(status);
  }

  function grid(host, { start, target }, text, state, id, solved) {
    const path = [start];
    const delta = { "→":1, "←":-1, "↑":-3, "↓":3 };
    for (const arrow of text.match(/[→←↑↓]/g)) path.push(path.at(-1) + delta[arrow]);
    const point = cell => [18 + cell % 3 * 32, 18 + Math.floor(cell / 3) * 32];
    const x = cell => point(cell)[0], y = cell => point(cell)[1];
    const board = document.createElement("div");
    board.className = "ls-grid";
    board.setAttribute("role", "img");
    const step = document.createElement("button");
    step.type = "button";
    state[id] ??= solved ? path.length - 1 : 0;
    function update() {
      const i = state[id], position = path[i];
      const row = ["trên", "giữa", "dưới"][Math.floor(position / 3)];
      const column = ["trái", "giữa", "phải"][position % 3];
      const label = (i ? "Bước " + i : "Bắt đầu") + ", hàng " + row + ", cột " + column;
      board.setAttribute("aria-label", label);
      board.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">
        <rect x="2" y="2" width="96" height="96" rx="7" fill="#fffaf1" stroke="currentColor"/>
        <path d="M34 2V98M66 2V98M2 34H98M2 66H98" stroke="#afa795"/>
        ${target == null ? "" : `<circle cx="${x(target)}" cy="${y(target)}" r="13" stroke="#855400" stroke-width="2" fill="#ffe477"/>`}
        <polyline points="${path.slice(0, i+1).map(cell=>point(cell).join(",")).join(" ")}"
          stroke="#3e7555" stroke-linejoin="round" stroke-linecap="round" stroke-width="4" fill="none"/>
        <circle cx="${x(start)}" cy="${y(start)}" r="4" fill="#204536"/>
        <g transform="translate(${point(position)})" fill="#265946">
          <rect x="-10" y="-8" width="20" height="16" rx="4"/>
          <path d="M0-12v5" stroke="#265946" stroke-width="2"/>
          <circle cy="-12" r="2.5"/><circle cx="-4" cy="-1" r="2" fill="white"/>
          <circle cx="4" cy="-1" r="2" fill="white"/><path d="M-3 4h6" stroke="white" stroke-width="1.5"/>
        </g>
      </svg>`;
      step.textContent = i === path.length - 1 ? "Về ô đầu" : "Đi bước " + (i+1);
      step.setAttribute("aria-label", step.textContent + ". " + label);
    }
    step.onclick = () => { state[id] = (state[id] + 1) % path.length; update(); };
    update();
    host.append(board, step);
  }

  // Both cases use the same vertical scale. A missing reading creates neither
  // a dot nor a segment across the gap. An intentionally faulty plot may
  // omit a real point. Retain that measurement in the data and description.
  function plot(host, figure, peer) {
    const { temperatures, hour, omitted } = figure;
    const plotted = i => temperatures[i] != null && i !== omitted;
    const all = [...temperatures, ...peer.temperatures].filter(v => v != null);
    const min = Math.max(0, Math.min(...all) - 1), max = Math.max(...all) + 1;
    const x = i => 21 + i * 124 / (temperatures.length - 1);
    const y = t => 83 - (t - min) * 60 / (max - min);
    const note = i => hour == null ? "Lần " + (i + 1) : (hour + i) + "h";
    const chart = document.createElement("div");
    chart.className = "ls-plot";
    chart.setAttribute("role", "img");
    chart.setAttribute("aria-label", temperatures.map((t,i) =>
      note(i) + (t == null ? " thiếu số đo" : " đo được " + t + " độ C") +
      (i === omitted ? " nhưng bị bỏ sót khi vẽ" : "")).join(". "));
    let lines = "", labels = "";
    temperatures.forEach((t, i) => {
      labels += `<text x="${x(i)}" y="107">${note(i)}</text>`;
      if (!plotted(i)) {
        labels += `<text x="${x(i)}" y="54" fill="#923821">${i === omitted ? "Bỏ sót" : "Thiếu"}</text>`;
        return;
      }
      if (i && plotted(i-1))
        lines += `<line x1="${x(i-1)}" y1="${y(temperatures[i-1])}" x2="${x(i)}" y2="${y(t)}" />`;
      labels += `<circle cx="${x(i)}" cy="${y(t)}" r="5" fill="#185a49"/>
        <text x="${x(i)}" y="${y(t)-9}">${t}°</text>`;
    });
    chart.innerHTML = `<svg viewBox="0 0 168 116" aria-hidden="true">
      <path d="M7 83H161M7 53H161M7 23H161" stroke="#c9c3b8" stroke-dasharray="4 3"/>
      <g stroke="#185a49" stroke-width="3">${lines}</g>
      <g text-anchor="middle" fill="#193f35" font-size="13" font-weight="700">${labels}</g>
    </svg>`;
    host.append(chart);
  }
  return { count, grid, plot };
})();
