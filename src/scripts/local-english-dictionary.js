// Shared by the word bank and reader dictionary; holds only recently displayed
// entries, never the complete dictionary. Module state also avoids load-order events.
const entries = new Map();
export function isDictionaryEntry(entry) {
  return (
    entry &&
    typeof entry.term === "string" &&
    /^[a-z]{4,20}$/.test(entry.term) &&
    Array.isArray(entry.senses) &&
    entry.senses.length > 0 &&
    entry.senses.length <= 3 &&
    entry.senses.every(
      (sense) =>
        sense &&
        ["noun", "verb", "adjective", "adverb"].includes(sense.pos) &&
        typeof sense.definition === "string" &&
        sense.definition.trim().length > 0 &&
        (sense.example === undefined || typeof sense.example === "string"),
    )
  );
}
export function registerLocalEntries(words) {
  for (const word of words) {
    if (!isDictionaryEntry(word)) continue;
    entries.delete(word.term);
    entries.set(word.term, word);
    if (entries.size > 2200) entries.delete(entries.keys().next().value);
  }
}
export function findLocalEntry(term) {
  return entries.get(term.toLowerCase());
}
