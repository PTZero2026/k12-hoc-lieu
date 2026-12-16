"use strict";

// Lesson Stage lessons built from the open K12 lesson. The current course already
// owns the tree, route and progress. Only public teaching material goes here.
const K12Course = (() => {
  // The template's N + a wrapping content field for long text on small screens.
  function N(x, y, l, text, k, options = {}) {
    return { x, y, l, s: "", k, w: 350, text, ...options };
  }

  // A lane runs from the evidence to its consequence. The renderer stacks lanes
  // on phones, preserving both the reading order and the direction of each edge.
  function lanes(...pairs) {
    return {
      on: pairs.flat(),
      e: pairs.map(([a, b]) => [a, b, ""]),
      f: pairs.map(([a, b], i) => [a, b, i ? "evt" : "req", i]),
    };
  }

  function compare(subject, title, young, example, task, check, figures) {
    const [question, before, first, why, after, second, whyNext, foil] = example;
    const ai = subject === "ai";
    const who = young ? "Con" : "Em";
    const result = ai ? "Lựa chọn" : "Kết quả";
    return {
      subject, young, t: title, d: ai ? "Kiểm tra thông tin" : "Thử hai trường hợp",
      n: {
        a: N(225, 140, "Lần đầu", before, "ext", { figure: figures?.[0] }),
        b: N(225, 420, "Lần sau", after, "db", { figure: figures?.[1] }),
        x: N(775, 140, result, first, "api"),
        y: N(775, 420, result, second, "api"),
        task: N(225, 280, ai ? "Việc cần làm" : "Đề bài", task, "ext"),
        check: N(775, 280, "Tự kiểm", check, "consumer", { cover: "Mở thẻ tự kiểm" }),
      },
      s: [
        { s: "Dự đoán", g: "PROBLEM", t: question, ...lanes(["a", "x"]),
          ask: { node: "x", other: foil || second, why },
          b: young ? "Con thử chọn nhé." : "Chọn kết quả em dự đoán. Em có thể thử lại." },
        { s: "Lý do", g: "IDEA", t: ai ? "Dựa vào đâu để quyết định?" : "Vì sao có kết quả này?",
          b: why, k: who + " chỉ vào chi tiết giúp mình chọn nhé." },
        { s: "Đổi thử", g: "DEMO", t: question, ...lanes(["b", "y"]),
          ask: { node: "y", other: foil || first, why: whyNext },
          b: who + " xem điều gì vừa thay đổi rồi chọn lại nhé." },
        { s: "So sánh", g: "FIX", t: question, ...lanes(["a", "x"], ["b", "y"]),
          b: why, k: whyNext, compare: true },
        { s: "Tự làm", g: "RECAP", t: young ? "Đến lượt con" : "Trở lại bài của em",
          ...lanes(["task", "check"]), b: who + " thử nói cách làm trước khi mở thẻ tự kiểm.",
          k: "Trở về bài để làm tiếp. Lượt thử này không tính điểm." },
      ],
    };
  }

  // Shown only after the independent project is submitted. No solutions,
  // assessment criteria, code or saved student work enter the walkthrough.
  function reflect(lesson, young) {
    const who = young ? "Con" : "Em";
    const prompts = [
      ["Dự đoán", "Nhớ lại lúc bắt đầu", lesson.question, "Điều mình nghĩ sẽ xảy ra là gì?"],
      ["Thử lại", "Xem lại lần thử", lesson.task, "Mình đã làm gì trước tiên?"],
      ["Đối chiếu", "Chỗ nào khác dự đoán?", "Nhớ lại kết quả khi làm thử.", "Điều gì làm mình ngạc nhiên?"],
      ["Kiểm tra", "Tìm một dấu hiệu", lesson.selfCheck, "Mình chỉ được chỗ đó trên sản phẩm chưa?"],
      ["Kể lại", "Kể lại bằng lời của mình", "Lúc đầu mình nghĩ…", "Sau khi làm, mình thấy…"],
    ];
    const n = {};
    const s = prompts.map(([label, title, text, prompt], i) => {
      n["a" + i] = N(225, 280, label, text, "ext");
      n["b" + i] = N(775, 280, "Tự hỏi", prompt, "consumer", { cover: "Mở thẻ" });
      return { s: label, t: title, g: ["IDEA", "DEMO", "PROBLEM", "FIX", "RECAP"][i],
        ...lanes(["a" + i, "b" + i]), b: who + " có thể chỉ vào sản phẩm hoặc nói cho người khác nghe." };
    });
    return { subject: "cs", young, t: lesson.title, d: "Nhìn lại bài tự làm", n, s };
  }

  function english(title, young, activity) {
    const { audio, clue, contrast, phrases, model, translation, speak, question } = activity;
    const who = young ? "Con" : "Em";
    const one = phrases.length === 1;
    const lang = "en";
    const picture = text => {
      if (!young) return;
      const clean = s => s.toLowerCase().replace(/[.?!]$/, "").replace(/^(a|an|the|my|i’m|i’d like|let’s|to the) /, "");
      return activity.options.find(o => clean(o.label) === clean(text))?.art;
    };
    return {
      subject: "english", young, t: title, d: one ? "Nghe và nói theo" : "Nghe và ghép lời",
      n: {
        audio: N(225, 140, "Lời nghe", audio, "ext", { lang, cover: "Xem lời nghe", mark: clue[0] }),
        question: N(775, 140, "Câu hỏi", question, "db"),
        a: N(225, 140, "Trong bài", clue[0], "ext", { lang, art: picture(clue[0]) }),
        x: N(775, 140, "Nghĩa", clue[1], "api"),
        b: N(225, 420, "Đổi thử", contrast[0], "db", { lang, art: picture(contrast[0]) }),
        y: N(775, 420, "Nghĩa", contrast[1], "api"),
        vi: N(225, 280, "Ý cần nói", phrases[0][1], "db"),
        line: N(775, 280, "Lời mẫu", model, "api", { lang, cover: "Xem mẫu" }),
        task: N(225, 280, "Đến lượt mình", translation || speak, "ext"),
      },
      s: [
        { s: "Nghe", t: "Nghe để tìm chi tiết", ...lanes(["audio", "question"]),
          b: who + " thử nghe trước. Nếu cần, mở lời nghe và nhìn phần tô màu." },
        { s: "Chọn ý", g: "PROBLEM", t: "Phần này có nghĩa gì?", ...lanes(["a", "x"]),
          b: who + " nghe lại rồi chọn một ý.",
          ask: { node: "x", other: contrast[1], why: "“" + clue[0] + "” có nghĩa là “" + clue[1] + "”." } },
        { s: "Đổi từ", g: "FIX", t: "Nghe hai cách nói", ...lanes(["a", "x"], ["b", "y"]),
          b: who + " nghe lần lượt từng thẻ. Chỗ tô màu làm nghĩa thay đổi.",
          compare: true, k: "Thử che nghĩa rồi nói lại bằng tiếng Việt." },
        { s: one ? "Nói theo" : "Ghép lời", g: "DEMO",
          t: one ? "Nghe rồi bắt chước" : "Ghép từng cụm theo lời mẫu",
          ...lanes(["vi", "line"]), phrases: one ? undefined : phrases,
          b: one ? who + " nghe mẫu, nói theo rồi mở thẻ để so lại." :
            who + " chọn cụm tiếng Anh khớp với ý đang hiện. Ghép xong, nghe cả lời mẫu." },
        { s: "Tự nói", g: "RECAP", t: "Thử nói khi che mẫu", ...lanes(["task", "line"]),
          b: who + " thử nói bằng tiếng Anh, rồi nghe hoặc mở mẫu để đối chiếu.",
          k: "Có nhiều cách nói đúng. Điều quan trọng là người nghe hiểu ý mình." },
      ],
    };
  }
  return { compare, english, reflect };
})();
