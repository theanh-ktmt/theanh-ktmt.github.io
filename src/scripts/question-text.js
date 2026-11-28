export function questionTextNode(question) {
  const copy = document.createElement("span");
  copy.className = "ef-question-copy";
  copy.lang = "en";
  if (question.instruction) {
    const task = document.createElement("span");
    task.className = "ef-question-task";
    task.textContent = question.instruction;
    copy.append(task);
  }
  const stem = document.createElement("span");
  stem.className = "ef-question-stem";
  stem.textContent = question.prompt;
  copy.append(stem);
  return copy;
}
