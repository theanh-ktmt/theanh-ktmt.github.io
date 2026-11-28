export const normalizeAnswer = (value) =>
  String(value ?? "")
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "")
    .trim();
export const checkAnswer = (question, value) => {
  const answer = normalizeAnswer(value);
  return (
    !!answer &&
    (question.accepted || [question.answer]).some(
      (option) => normalizeAnswer(option) === answer,
    )
  );
};
