"use strict";

// Short, ungraded practice. Only the current page owns the selection.
function extraPractice({ question, correct, other, hint, why }, {
  title = "Thử thêm một tình huống",
  listen,
  listenChoices,
  english = false,
} = {}) {
  const element = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const pane = element("details");
  pane.className = "extra-practice";
  const summary = element("summary", title);
  const body = element("div");
  const group = element("fieldset");
  const prompt = element("legend", question);
  const feedback = element("p");
  feedback.setAttribute("role", "status");
  if (english) prompt.lang = "en";
  group.append(prompt);
  body.append(element("small", english
    ? "Nghe hoặc đọc rồi chọn nghĩa phù hợp. Không tính điểm."
    : "Luyện tự chọn, không tính điểm."), group, feedback);
  const answers = Math.random() < 0.5 ? [correct, other] : [other, correct];
  if (listen) {
    const read = element("button", english ? "Nghe chậm" : "Nghe câu hỏi và lựa chọn");
    read.type = "button";
    read.className = "extra-read";
    read.onclick = () => listen(english ? question : [question, ...answers, feedback.textContent].join(". "));
    group.append(read);
  }
  if (listenChoices) {
    const read = element("button", "Nghe hai lựa chọn");
    read.type = "button";
    read.className = "extra-read";
    read.onclick = () => listenChoices("Ở trên. " + answers[0] + ". Ở dưới. " + answers[1] + ".");
    group.append(read);
  }
  for (const text of answers) {
    const button = element("button", text);
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => {
      for (const option of group.querySelectorAll("[aria-pressed]"))
        option.setAttribute("aria-pressed", String(option === button));
      const ok = text === correct;
      group.dataset.result = ok ? "right" : "retry";
      feedback.textContent = ok ? "Đúng rồi. " + why : "Thử lại nhé. " + hint;
    };
    group.append(button);
  }
  pane.append(summary, body);
  return pane;
}
