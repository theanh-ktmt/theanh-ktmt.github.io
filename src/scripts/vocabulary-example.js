export function exampleParts(text, term) {
  if (!term) return [{ text, match: false }];
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`\\b(${escaped})\\b`, "gi");
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({
      text: part,
      match: part.toLowerCase() === term.toLowerCase(),
    }));
}

// Shared by the reader dictionary and dynamic vocabulary rows. Source text is
// always inserted as text nodes, including highlighted words.
export function contextExample(text, term) {
  const figure = document.createElement("figure");
  figure.className = "vocabulary-example";
  const label = document.createElement("figcaption");
  label.textContent = "Example";
  const quote = document.createElement("blockquote");
  quote.lang = "en";
  for (const part of exampleParts(text, term)) {
    if (part.match) {
      const mark = document.createElement("mark");
      mark.textContent = part.text;
      quote.append(mark);
    } else quote.append(document.createTextNode(part.text));
  }
  const voice = document.createElement("button");
  voice.type = "button";
  voice.lang = "en";
  voice.className = "ef-speak";
  voice.dataset.speak = text;
  voice.title = "Listen · device voice";
  voice.setAttribute("aria-label", "Listen: " + text);
  voice.setAttribute("aria-pressed", "false");
  voice.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';
  quote.append(" ", voice);
  figure.append(label, quote);
  return figure;
}
