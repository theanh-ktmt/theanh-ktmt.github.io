import { normalizeAnswer, checkAnswer } from "./quiz-answers.mjs";
import { questionTextNode } from "./question-text.js";
const shuffled = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
for (const quiz of document.querySelectorAll("[data-ef-quiz]")) {
  const bank = JSON.parse(quiz.querySelector("[data-quiz-data]").textContent),
    count = Number(quiz.dataset.quizCount),
    vi = quiz.dataset.quizLang === "vi";
  const $ = (selector) => quiz.querySelector(selector),
    form = $("[data-quiz-form]"),
    host = $("[data-quiz-questions]"),
    submit = $("[data-quiz-submit]"),
    retake = $("[data-quiz-retake]"),
    result = $("[data-quiz-result]");
  let questions = bank.slice(0, count),
    submitted = false;
  const response = (field) =>
    field.querySelector("[data-gap-input]")?.value ??
    field.querySelector("input:checked")?.value ??
    "";
  function progress() {
    if (submitted) return;
    let answered = 0;
    for (const field of host.querySelectorAll("fieldset"))
      if (normalizeAnswer(response(field))) answered++;
    $("[data-quiz-progress]").textContent =
      `${answered} / ${questions.length} ${vi ? "câu đã trả lời" : "answered"}`;
  }
  form.addEventListener("input", (event) => {
    if (event.target.matches("[data-gap-input]"))
      event.target.setCustomValidity("");
    progress();
  });
  form.addEventListener("change", progress);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submitted) return;
    for (const input of host.querySelectorAll("[data-gap-input]"))
      if (!normalizeAnswer(input.value)) {
        input.setCustomValidity(
          vi
            ? "Hãy nhập từ hoặc cụm từ còn thiếu."
            : "Enter the missing word or phrase.",
        );
        input.reportValidity();
        return;
      }
    if (!form.reportValidity()) return;
    const fields = [...host.querySelectorAll("fieldset")];
    let score = 0;
    for (const [i, q] of questions.entries()) {
      const field = fields[i],
        value = response(field),
        correct = checkAnswer(q, value);
      if (correct) score++;
      field.dataset.result = correct ? "correct" : "incorrect";
      for (const radio of field.querySelectorAll("input[type=radio]")) {
        radio.disabled = true;
        const label = radio.closest("label");
        if (radio.value === q.answer) {
          label.dataset.correct = "true";
          const badge = document.createElement("span");
          badge.className = "ef-option-feedback";
          badge.textContent = vi ? "✓ Đáp án đúng" : "✓ Correct answer";
          label.append(badge);
        } else if (radio.checked) {
          label.dataset.incorrect = "true";
          const badge = document.createElement("span");
          badge.className = "ef-option-feedback";
          badge.textContent = vi ? "Bạn đã chọn" : "Your answer";
          label.append(badge);
        }
      }
      const explanation = field.querySelector("[data-quiz-explanation]");
      explanation.hidden = false;
      const verdict = document.createElement("strong");
      verdict.textContent = correct
        ? vi
          ? "Đúng."
          : "Correct."
        : vi
          ? "Chưa đúng."
          : "Not quite.";
      explanation.append(verdict);
      const gap = field.querySelector("[data-gap-input]");
      if (gap) {
        gap.disabled = true;
        gap.setAttribute("aria-invalid", String(!correct));
        gap.setAttribute("aria-describedby", explanation.id);
        const answer = document.createElement("p");
        answer.lang = "en";
        answer.textContent =
          "Answer: " + (q.accepted || [q.answer]).join(" / ");
        explanation.append(answer);
      }
      const why = document.createElement("p");
      why.textContent = q.why;
      explanation.append(why);
    }
    submitted = true;
    submit.hidden = true;
    retake.hidden = false;
    result.hidden = false;
    result.replaceChildren();
    const heading = document.createElement("strong");
    heading.textContent = `${score} / ${questions.length}`;
    const message = document.createElement("p");
    message.textContent =
      score === questions.length
        ? vi
          ? "Bạn đã trả lời đúng tất cả."
          : "All correct — nicely done."
        : vi
          ? `Bạn đúng ${score}/${questions.length} câu. Xem lời giải rồi thử lại nhé.`
          : `You got ${score} out of ${questions.length} correct. Review the explanations and try again.`;
    result.append(heading, message);
    $("[data-quiz-progress]").textContent = vi
      ? "Đã chấm bài"
      : "Quiz complete";
    result.focus();
  });
  function newAttempt(focus = false) {
    const previous = questions.map((q) => q.id).join(",");
    questions = shuffled(bank).slice(0, count);
    if (questions.map((q) => q.id).join(",") === previous)
      questions.push(questions.shift());
    submitted = false;
    host.replaceChildren();
    questions.forEach((q, i) => {
      const field = document.createElement("fieldset");
      field.className = "ef-quiz-question";
      field.dataset.questionId = q.id;
      const legend = document.createElement("legend"),
        number = document.createElement("span"),
        prompt = questionTextNode(q);
      number.className = "ef-quiz-number";
      number.textContent = String(i + 1).padStart(2, "0");
      legend.append(number, prompt);
      field.append(legend);
      if (q.kind === "gap") {
        const label = document.createElement("label");
        label.className = "ef-gap-label";
        label.lang = "en";
        const text = document.createElement("span");
        text.textContent = "Missing word or phrase";
        const input = document.createElement("input");
        input.type = "text";
        input.required = true;
        input.maxLength = 100;
        input.dataset.gapInput = "";
        input.autocomplete = "off";
        input.setAttribute("autocapitalize", "off");
        input.spellcheck = false;
        input.lang = "en";
        input.placeholder = "Type your answer…";
        label.append(text, input);
        field.append(label);
      } else {
        const options = document.createElement("div");
        options.className = "ef-quiz-options";
        shuffled(q.options).forEach((option, j) => {
          const label = document.createElement("label");
          label.className = "ef-quiz-option";
          const radio = document.createElement("input");
          radio.type = "radio";
          radio.name = quiz.dataset.quizId + "-question-" + i;
          radio.value = option;
          radio.required = true;
          const key = document.createElement("span");
          key.className = "ef-option-key";
          key.setAttribute("aria-hidden", "true");
          key.textContent = String.fromCharCode(65 + j);
          const text = document.createElement("span");
          text.lang = "en";
          text.textContent = option;
          label.append(radio, key, text);
          options.append(label);
        });
        field.append(options);
      }
      const explanation = document.createElement("div");
      explanation.className = "ef-quiz-explanation";
      explanation.dataset.quizExplanation = "";
      explanation.id = quiz.dataset.quizId + "-explanation-" + i;
      explanation.hidden = true;
      field.append(explanation);
      host.append(field);
    });
    submit.hidden = false;
    retake.hidden = true;
    result.hidden = true;
    result.replaceChildren();
    progress();
    if (focus) host.querySelector("input")?.focus();
  }
  retake.addEventListener("click", () => newAttempt(true));
  newAttempt();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) newAttempt();
  });
}
