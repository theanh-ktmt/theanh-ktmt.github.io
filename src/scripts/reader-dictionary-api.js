// Normalize providers to the reader's existing presentation shape.
export function normalizeWiktionary(data) {
  if (!Array.isArray(data?.entries)) return [];
  const flatten = (senses, depth = 0) =>
    !Array.isArray(senses) || depth > 3
      ? []
      : senses
          .slice(0, 20)
          .flatMap((sense) => [sense, ...flatten(sense.subsenses, depth + 1)]);
  return data.entries
    .filter((entry) => entry.language?.code === "en")
    .slice(0, 3)
    .map((entry) => ({
      forms: (entry.forms || [])
        .map((form) => form.word)
        .filter((word) => typeof word === "string" && word.length <= 80)
        .slice(0, 20),
      phonetic: entry.pronunciations?.find((item) => item.type === "ipa")?.text,
      meanings: [
        {
          partOfSpeech: entry.partOfSpeech || "",
          definitions: flatten(entry.senses)
            .filter(
              (sense) =>
                typeof sense.definition === "string" && sense.definition.trim(),
            )
            .slice(0, 3)
            .map((sense) => ({
              definition: sense.definition,
              example: sense.examples?.find(
                (text) => typeof text === "string" && text.length <= 500,
              ),
              translations: (sense.translations || [])
                .filter(
                  (item) =>
                    ["vi", "vie"].includes(item.language?.code) &&
                    typeof item.word === "string",
                )
                .map((item) => item.word),
            })),
        },
      ],
      sourceUrls: [data.source?.url],
      license: data.source?.license,
      provider: "FreeDictionaryAPI.com",
      providerUrl: "https://freedictionaryapi.com/",
    }))
    .filter((entry) =>
      entry.meanings.some((meaning) => meaning.definitions.length),
    );
}

export async function lookupDictionary(word, json, signal) {
  const bounded = () => AbortSignal.any([signal, AbortSignal.timeout(4000)]);
  try {
    const raw = await json(
      "https://freedictionaryapi.com/api/v1/entries/en/" +
        encodeURIComponent(word.toLowerCase()) +
        "?translations=true",
      bounded(),
    );
    const entries = normalizeWiktionary(raw);
    if (entries.length) return entries;
  } catch (error) {
    if (signal.aborted) throw error;
  }
  // Independent legacy provider for temporary errors, timeouts or missing entries.
  const entries = await json(
    "https://api.dictionaryapi.dev/api/v2/entries/en/" +
      encodeURIComponent(word.toLowerCase()),
    bounded(),
  );
  if (
    !Array.isArray(entries) ||
    !entries.some((entry) =>
      entry.meanings?.some((meaning) =>
        meaning.definitions?.some((item) => item.definition),
      ),
    )
  ) {
    throw Error("No dictionary entry found. Try Oxford or Cambridge below.");
  }
  return entries;
}

export function vietnameseSenses(entries) {
  const result = [];
  for (const entry of entries || [])
    for (const meaning of entry.meanings || []) {
      for (const sense of meaning.definitions || []) {
        const words = [...new Set(sense.translations || [])];
        if (words.length)
          result.push({
            meaning: words.slice(0, 5).join(", "),
            definition: sense.definition,
          });
      }
    }
  return result.slice(0, 3);
}
