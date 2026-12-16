"use strict";

(() => {
  const el = (tag, text, css) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    return node;
  };
  const filter = document.getElementById("filter");
  const gradeName = grade => grade === 0 ? "Mẫu giáo" : "Lớp " + grade;
  aiCourse.forEach((_,g) => filter.add(new Option(gradeName(g), g)));
  filter.add(new Option("Ngoại khóa", "ngoai-khoa"));
  const initial = new URLSearchParams(location.search).get("lop");
  if (initial !== null && [...filter.options].some(o => o.value === initial)) filter.value = initial;

  function render() {
    const sheets = document.getElementById("sheets"), contents = document.getElementById("contents");
    const workshopOnly = filter.value === "ngoai-khoa";
    const route = workshopOnly ? "#ngoai-khoa" : "#lop/" + filter.value;
    document.getElementById("course-link").href = "index.html" + (filter.value === "all" ? "" : route);
    sheets.replaceChildren(); contents.replaceChildren();
    aiCourse.forEach((course,g) => {
      if (filter.value !== "all" && filter.value !== String(g)) return;
      const grade = gradeName(g), group = el("section","","unit");
      const entry = el("li"), anchor = el("a",grade + " · " + course.theme);
      anchor.href = "#khoi-" + g; entry.append(anchor); contents.append(entry);
      function sheet(heading) {
        const section = el("div","","sheet");
        section.append(el("p", grade + " · Sử dụng AI", "kicker"),el("h2",heading));
        group.append(section);
        return section;
      }
      function coaching(article, n) {
        const key = g + "." + n, support = aiPractice[key], more = support.extra;
        const transfer = el("p",support.observe,"transfer");
        transfer.prepend(el("strong","Thử với ví dụ mới · "));
        article.append(transfer);
        const notes = el("details","","task-guide no-print");
        const open = el("a","Mở bài thực hành của học sinh →");
        open.href = "index.html#lop/" + g + "/bai/" + n;
        notes.append(el("summary","Gợi ý, học liệu và câu luyện thêm"),el("p",support.hint));
        notes.append(el("p",support.start), el("p",support.check),
          el("h4","Thử thêm"),el("p",more.question),el("p","Gợi ý · " + more.hint),
          el("p","Đáp án · " + more.correct + " — " + more.why),open);
        article.append(notes);
      }
      let page = sheet(course.theme);
      page.id = "khoi-" + g;
      page.append(el("p","Mục tiêu · " + course.goal));
      course.lessons.forEach((lesson,i) => {
        if (i === 2) page = sheet("Vận dụng và dự án");
        const article = el("article"), list = el("ul");
        const support = aiPractice[g + "." + (i+1)];
        article.append(el("h3","Bài " + (i+1) + " · " + lesson.title),el("p",lesson.idea));
        const material = aiPracticeMaterials[g + "." + (i+1)];
        if (material) article.append(el("p",material,"material"));
        if (support.replyFirst) article.append(el("p",lesson.task),el("p","Ghi lại lời đáp đầu tiên trước khi mở câu hỏi. Nếu học sinh chuyển tin ngay, hỏi lại xem em đã có căn cứ gì."));
        article.append(el("h4","Hỏi học sinh"),el("p",lesson.question));
        for (let j=0;j<3;j++) list.append(el("li",lesson.options[(g+i+1+j)%3]));
        article.append(list,el("p","Đáp án · " + lesson.options[0].replace(/[.!?]$/, "") + ". " + lesson.reason));
        if (!support.replyFirst) article.append(el("h4",g <= 2 ? "Đến lượt con" : "Đến lượt em"),el("p",lesson.task));
        else article.append(el("p","Tự kiểm · " + support.check));
        coaching(article, i+1);
        page.append(article);
      });
      const project = el("article"), checks = el("ol");
      course.project.steps.forEach(step => checks.append(el("li",step)));
      project.append(el("h3","Dự án · " + course.project.title),el("p",course.project.brief));
      const material = aiPracticeMaterials[g + ".5"];
      if (material) project.append(el("p",material,"material"));
      project.append(el("h4","Bằng chứng cần quan sát"),checks);
      coaching(project, course.lessons.length + 1);
      page.append(project);
      sheets.append(group);
    });
    if (filter.value === "all" || workshopOnly) {
      const group = el("section","","unit");
      group.id = "ngoai-khoa";
      const entry = el("li"), anchor = el("a","Ngoại khóa · 15 chuyên đề thực hành");
      anchor.href = "#ngoai-khoa";
      entry.append(anchor);
      contents.append(entry);
      for (const [slug,item] of Object.entries(aiWorkshops)) {
        const help = aiPractice["workshop." + slug];
        const page = el("div","","sheet");
        const list = el("ul");
        for (const answer of item.options) list.append(el("li",answer));
        const open = el("a","Mở chuyên đề và học liệu →","no-print");
        open.href = "index.html#ngoai-khoa/" + slug;
        page.append(el("p","Ngoại khóa · " + item.tool,"kicker"),el("h2",item.title),
          el("p",item.idea),el("h3","Dữ liệu mẫu"),el("p",item.material,"material"),
          el("h3","Tình huống"),el("p",item.sample),el("p",item.question),list,
          el("p","Gợi ý · " + help.hint),el("p","Đáp án · " + item.options[0] + " — " + item.reason),
          el("h3","Thực hành"),el("p",item.task),el("p",help.start),el("p","Tự kiểm · " + help.check),
          el("h3","Thử thêm"),el("p",help.extra.question),el("p","Gợi ý · " + help.extra.hint),
          el("p","Đáp án · " + help.extra.correct + " — " + help.extra.why),
          el("p",item.preparation,"directions"),open);
        group.append(page);
      }
      sheets.append(group);
    }
  }
  filter.onchange = render;
  document.getElementById("print").onclick = () => window.print();
  render();
})();
