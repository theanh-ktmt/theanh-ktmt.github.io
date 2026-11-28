import {
  sampleExam,
  shuffle,
  EXAM_COUNT,
  EXAM_DURATION,
} from "./english-exam-core.mjs";
import { checkAnswer, normalizeAnswer } from "./quiz-answers.mjs";
import { questionTextNode } from "./question-text.js";
const root = document.querySelector("[data-english-exam]");
if (root) {
  const $ = (selector) => root.querySelector(selector);
  const bank = JSON.parse($("[data-exam-bank]").textContent);
  const byId = new Map(bank.map((q) => [q.id, q]));
  let state,
    interval,
    warning = false;
  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const response = (field) =>
    field.querySelector("[data-exam-gap]")?.value ??
    field.querySelector("input:checked")?.value ??
    "";
  function snapshot() {
    for (const field of $("[data-exam-questions]").querySelectorAll("fieldset"))
      state.answers[field.dataset.questionId] = response(field);
    progress();
  }
  function progress() {
    const answered = Object.values(state.answers).filter(
      normalizeAnswer,
    ).length;
    $("[data-exam-progress]").textContent =
      `${answered} / ${EXAM_COUNT} câu đã trả lời`;
  }
  function tick() {
    if (state.status !== "active") return;
    const left = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    $("[data-exam-clock]").textContent =
      `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
    if (left <= 300 && !warning) {
      warning = true;
      $("[data-exam-announcement]").textContent = "Còn dưới 5 phút làm bài.";
    }
    if (!left) finish(true);
  }
  function render() {
    $("[data-exam-intro]").hidden = true;
    $("[data-exam-active]").hidden = false;
    $("[data-exam-result]").hidden = true;
    $("[data-exam-retake]").hidden = true;
    $("[data-exam-submit]").hidden = false;
    $("[data-exam-questions]").replaceChildren();
    for (const [i, id] of state.ids.entries()) {
      const q = byId.get(id),
        field = el("fieldset", undefined, "ef-quiz-question");
      field.dataset.questionId = id;
      const legend = el("legend");
      legend.append(
        el("span", String(i + 1).padStart(2, "0"), "ef-quiz-number"),
      );
      const prompt = questionTextNode(q);
      legend.append(prompt);
      field.append(legend);
      const level = el(
        "p",
        `Grade ${q.grade} · ${q.kind === "gap" ? "Fill in the blank" : "Multiple choice"}`,
        "ef-exam-level",
      );
      level.lang = "en";
      field.append(level);
      if (q.kind === "gap") {
        const label = el("label", undefined, "ef-gap-label");
        label.lang = "en";
        label.append(el("span", "Missing word or phrase"));
        const input = el("input");
        input.type = "text";
        input.dataset.examGap = "";
        input.maxLength = 100;
        input.lang = "en";
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
        input.value = state.answers[id] || "";
        label.append(input);
        field.append(label);
      } else {
        const options = el("div", undefined, "ef-quiz-options");
        for (const value of state.options[id]) {
          const label = el("label", undefined, "ef-quiz-option"),
            radio = el("input");
          radio.type = "radio";
          radio.name = id;
          radio.value = value;
          radio.checked = state.answers[id] === value;
          const text = el("span", value);
          text.lang = "en";
          label.append(radio, text);
          options.append(label);
        }
        field.append(options);
      }
      const explanation = el("div", undefined, "ef-quiz-explanation");
      explanation.dataset.examExplanation = "";
      explanation.id = "exam-feedback-" + id;
      explanation.hidden = true;
      field.append(explanation);
      $("[data-exam-questions]").append(field);
    }
    progress();
  }
  function finish(expired = false) {
    if (state.status !== "active") return;
    snapshot();
    state.status = "complete";
    state.expired = expired;
    state.finishedAt = Date.now();
    clearInterval(interval);
    let score = 0;
    const grades = new Map();
    for (const field of $("[data-exam-questions]").querySelectorAll(
      "fieldset",
    )) {
      const q = byId.get(field.dataset.questionId),
        value = state.answers[q.id] || "",
        correct = checkAnswer(q, value);
      if (correct) score++;
      const grade = grades.get(q.grade) || { correct: 0, total: 0 };
      grade.total++;
      if (correct) grade.correct++;
      grades.set(q.grade, grade);
      field.dataset.result = correct ? "correct" : "incorrect";
      for (const input of field.querySelectorAll("input")) {
        input.disabled = true;
        if (input.type === "radio") {
          const label = input.closest("label");
          if (input.value === q.answer) label.dataset.correct = "true";
          else if (input.checked) label.dataset.incorrect = "true";
        }
      }
      const feedback = field.querySelector("[data-exam-explanation]");
      feedback.hidden = false;
      feedback.replaceChildren();
      feedback.append(
        el(
          "strong",
          correct
            ? "✓ Đúng"
            : normalizeAnswer(value)
              ? "✕ Chưa đúng"
              : "— Chưa trả lời",
        ),
      );
      const answer = el(
        "p",
        "Answer: " + (q.accepted || [q.answer]).join(" / "),
      );
      answer.lang = "en";
      feedback.append(answer, el("p", q.why));
      const link = el("a", "Ôn lại: " + q.lesson);
      link.href = q.url;
      feedback.append(link);
      const gap = field.querySelector("[data-exam-gap]");
      if (gap) {
        gap.setAttribute("aria-invalid", String(!correct));
        gap.setAttribute("aria-describedby", feedback.id);
      }
    }
    const result = $("[data-exam-result]");
    result.replaceChildren();
    result.append(el("h2", `Kết quả: ${score} / ${EXAM_COUNT}`));
    const used = Math.min(
      EXAM_DURATION,
      Math.max(0, state.finishedAt - (state.deadline - EXAM_DURATION)),
    );
    result.append(
      el(
        "p",
        `${state.expired ? "Hết giờ · " : ""}Điểm: ${(score / 4).toFixed(2)} / 10 · Đúng ${Math.round((score / EXAM_COUNT) * 100)}% · Thời gian: ${Math.floor(used / 60000)} phút ${Math.floor(used / 1000) % 60} giây.`,
      ),
    );
    const dl = el("dl", undefined, "ef-exam-breakdown");
    for (const [grade, item] of [...grades].sort((a, b) => a[0] - b[0])) {
      const row = el("div");
      row.append(
        el("dt", "Lớp " + grade),
        el("dd", `${item.correct} / ${item.total}`),
      );
      dl.append(row);
    }
    result.append(
      dl,
      el(
        "p",
        "Xem đáp án và giải thích dưới từng câu. Chọn “Ôn lại” để mở đúng bài học.",
      ),
    );
    result.hidden = false;
    $("[data-exam-submit]").hidden = true;
    $("[data-exam-retake]").hidden = false;
    $("[data-exam-clock]").textContent = state.expired ? "00:00" : "Đã nộp";
    result.focus();
  }
  function start() {
    clearInterval(interval);
    warning = false;
    const questions = sampleExam(bank);
    state = {
      ids: questions.map((q) => q.id),
      options: Object.fromEntries(
        questions
          .filter((q) => q.kind === "choice")
          .map((q) => [q.id, shuffle(q.options)]),
      ),
      answers: {},
      deadline: Date.now() + EXAM_DURATION,
      status: "active",
    };
    render();
    tick();
    interval = setInterval(tick, 1000);
    $("[data-exam-questions] legend")?.scrollIntoView({ block: "center" });
    $("[data-exam-questions] input")?.focus({ preventScroll: true });
  }
  $("[data-exam-start]").addEventListener("click", start);
  $("[data-exam-retake]").addEventListener("click", start);
  $("[data-exam-form]").addEventListener("input", () => {
    if (state?.status === "active") {
      tick();
      if (state.status === "active") snapshot();
    }
  });
  $("[data-exam-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    finish(Date.now() >= state.deadline);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state?.status === "active") tick();
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    clearInterval(interval);
    state = undefined;
    warning = false;
    $("[data-exam-intro]").hidden = false;
    $("[data-exam-active]").hidden = true;
    $("[data-exam-questions]").replaceChildren();
  });
}
