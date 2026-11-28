// Keep source-backed examples shared between lookup and the vocabulary list.
const contexts = new Map();
const listeners = new Set();
export function rememberContext(term, entries) {
  const examples = [];
  for (const entry of entries || []) {
    for (const meaning of entry.meanings || []) {
      for (const sense of meaning.definitions || []) {
        if (
          typeof sense.example !== "string" ||
          !sense.example.trim() ||
          typeof sense.definition !== "string" ||
          !sense.definition.trim()
        )
          continue;
        if (examples.some((item) => item.example === sense.example)) continue;
        examples.push({
          example: sense.example,
          definition: sense.definition,
          forms: entry.forms || [],
          source: entry.sourceUrls?.[0],
          license: entry.license,
          provider: entry.provider,
          providerUrl: entry.providerUrl,
          kind: entry.generated ? "ai" : "dictionary",
          translation: sense.exampleTranslation,
        });
        if (examples.length === 3) break;
      }
      if (examples.length === 3) break;
    }
    if (examples.length === 3) break;
  }
  // An empty response must not erase context obtained earlier.
  if (!examples.length) return;
  const word = term.toLowerCase();
  contexts.delete(word);
  contexts.set(word, examples);
  if (contexts.size > 2200) contexts.delete(contexts.keys().next().value);
  for (const listener of listeners) listener(word);
}
export function findContext(term) {
  return contexts.get(term.toLowerCase());
}
export function onContext(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
