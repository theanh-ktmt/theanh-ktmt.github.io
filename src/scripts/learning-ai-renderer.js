import { contextExample, exampleParts } from "./vocabulary-example.js";
const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
function section(title) {
  const root = node("section", null, "learning-note-section");
  root.append(node("h4", title, "learning-note-label"));
  return root;
}
export function renderLearningNote(profile, { phonetic = "" } = {}) {
  const root = node("article", null, "learning-note");
  const header = node("header", null, "learning-note-header");
  if (profile.mode === "translation")
    header.classList.add("learning-note-header--sentence");
  const title = node("div");
  title.append(
    node(
      "span",
      profile.mode === "word" ? "WORD STUDY" : "SENTENCE STUDY",
      "learning-note-eyebrow",
    ),
    node("h3", profile.text),
  );
  const pronunciation = node("div", null, "learning-note-pronunciation");
  if (profile.partOfSpeech)
    pronunciation.append(node("span", profile.partOfSpeech));
  const ipa = node("span", phonetic);
  ipa.dataset.learningPhonetic = "";
  ipa.hidden = !phonetic;
  pronunciation.append(ipa);
  const listen = node("button", "Listen", "learning-note-listen");
  listen.type = "button";
  listen.dataset.speak = profile.text;
  listen.setAttribute("aria-label", "Listen: " + profile.text);
  listen.setAttribute("aria-pressed", "false");
  pronunciation.append(listen);
  title.append(pronunciation);
  header.append(title, node("span", "AI-generated", "learning-note-badge"));
  root.append(header);
  if (profile.context) {
    const context = section("Trong câu này");
    const quote = node("blockquote", null, "learning-note-context");
    quote.lang = "en";
    for (const part of exampleParts(
      profile.context,
      profile.text,
      profile.examples.map((example) => example.focus),
    )) {
      if (part.match) quote.append(node("mark", part.text));
      else quote.append(document.createTextNode(part.text));
    }
    context.append(
      quote,
      node("p", profile.contextMeaningVi, "learning-note-context-meaning"),
      node("p", profile.contextExplanation),
    );
    const translation = node("details");
    translation.append(
      node("summary", "Dịch câu"),
      node("p", profile.contextTranslation),
    );
    context.append(translation);
    root.append(context);
  }
  const meaning = section(
    profile.mode === "word" ? "Nghĩa của từ" : "Bản dịch",
  );
  meaning.append(node("p", profile.meaningVi, "learning-note-meaning"));
  if (profile.definition) {
    const definition = node(
      "p",
      profile.definition,
      "learning-note-definition",
    );
    definition.lang = "en";
    meaning.append(definition);
  }
  if (profile.explanation) meaning.append(node("p", profile.explanation));
  root.append(meaning);
  if (profile.examples.length) {
    const examples = section("Ví dụ trong ngữ cảnh");
    for (const example of profile.examples) {
      const figure = contextExample(
        example.sentence,
        profile.mode === "word" ? profile.text : example.focus,
        [example.focus],
      );
      figure.querySelector("figcaption").textContent = "Example";
      const translation = node("details", null, "learning-note-translation");
      translation.append(
        node("summary", "Xem bản dịch"),
        node("p", example.translation),
      );
      figure.append(translation);
      examples.append(figure);
    }
    root.append(examples);
  }
  if (profile.collocations.length) {
    const phrases = section("Cụm từ thường gặp");
    const list = node("dl", null, "learning-note-phrases");
    for (const item of profile.collocations) {
      const term = node("dt", item.phrase);
      term.lang = "en";
      list.append(term, node("dd", item.meaningVi));
    }
    phrases.append(list);
    root.append(phrases);
  }
  if (profile.usageNote) {
    const usage = section("Lưu ý cách dùng");
    usage.append(node("p", profile.usageNote));
    root.append(usage);
  }
  const model = profile.provenance.model.startsWith("gemma")
    ? "Gemma 4"
    : "Gemini";
  root.append(
    node(
      "p",
      `AI-generated learning notes · ${model}`,
      "dictionary-source muted",
    ),
  );
  return root;
}
