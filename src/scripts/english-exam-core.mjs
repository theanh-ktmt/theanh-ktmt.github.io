export const EXAM_COUNT = 40;
export const EXAM_DURATION = 30 * 60 * 1000;
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function sampleExam(bank, random = Math.random) {
  const grades = Array.from({ length: 12 }, (_, i) => i + 1);
  const extra = new Set(shuffle(grades, random).slice(0, 4));
  const chosen = [],
    prompts = new Set();
  for (const grade of shuffle(grades, random)) {
    const pool = shuffle(
      bank.filter((q) => q.grade === grade),
      random,
    );
    const take = (q) => {
      chosen.push(q);
      prompts.add(q.prompt);
    };
    // Each grade contributes both formats, plus 1–2 additional questions.
    for (const kind of ["choice", "gap"]) {
      const q = pool.find((q) => q.kind === kind && !prompts.has(q.prompt));
      if (!q) throw Error(`Insufficient ${kind} questions for grade ${grade}`);
      take(q);
    }
    const target = extra.has(grade) ? 4 : 3;
    for (const q of pool) {
      if (chosen.filter((q) => q.grade === grade).length >= target) break;
      if (!prompts.has(q.prompt)) take(q);
    }
    if (chosen.filter((q) => q.grade === grade).length !== target)
      throw Error("Insufficient question bank");
  }
  return shuffle(chosen, random);
}
