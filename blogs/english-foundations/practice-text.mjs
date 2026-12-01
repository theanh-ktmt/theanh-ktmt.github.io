// Separate a task directive from the sentence being tested. Do not split a
// stand-alone conceptual question that has no following sentence.
export function questionText(text) {
  const instructions = [];
  let prompt = text,
    match;
  while (
    (match =
      /^((?:Use|Complete|Choose|Reporting|Report|Ask|Put|Add)\b[^.!?:]*?)[.:]\s+([\s\S]+)$/.exec(
        prompt,
      ))
  ) {
    if (!(instructions.length && match[1] === "Use be"))
      instructions.push(match[1] + ".");
    prompt = match[2];
  }
  return {
    instruction: instructions.length ? instructions.join(" ") : undefined,
    prompt,
  };
}

export function gapVariants(answers) {
  const result = new Set(answers);
  // Accept both common spelling conventions without changing the requested
  // tense or accepting a different grammatical construction.
  for (const answer of answers) {
    if (answer.includes("cancelled"))
      result.add(answer.replaceAll("cancelled", "canceled"));
    if (answer.includes("travelling"))
      result.add(answer.replaceAll("travelling", "traveling"));
    if (answer === "Let’s") result.add("Let us");
  }
  return [...result];
}
