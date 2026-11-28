import manifest from "../data/learning-ai-manifest.json";
const settings = import.meta.env || {};
const endpoint =
  settings.PUBLIC_LEARNING_API_URL ||
  (settings.DEV ? "http://127.0.0.1:8787" : "");
const cache = new Map();
export const aiIsConfigured = () => !!endpoint;
export const hasSavedNote = (text) => !!manifest.entries[text.toLowerCase()];
export async function loadLearningNote(
  input,
  { signal, generate = false } = {},
) {
  const key = JSON.stringify([
    input.text.toLowerCase(),
    input.context || "",
    input.definition || "",
  ]);
  if (cache.has(key)) return cache.get(key);
  const path = !input.context && manifest.entries[input.text.toLowerCase()];
  let profile;
  if (path) {
    const response = await fetch(path, { signal });
    if (!response.ok) throw Error("Learning note unavailable.");
    profile = await response.json();
  } else if (generate && endpoint) {
    const response = await fetch(endpoint.replace(/\/$/, "") + "/v1/learn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal,
    });
    if (!response.ok)
      throw Error(
        response.status === 429
          ? "AI is busy. Please try again shortly."
          : "AI notes are unavailable right now. Dictionary lookup still works.",
      );
    profile = (await response.json()).profile;
  } else return null;
  if (
    !profile ||
    profile.provenance?.kind !== "ai" ||
    profile.text.toLowerCase() !== input.text.toLowerCase() ||
    !Array.isArray(profile.examples)
  )
    throw Error("Invalid learning note.");
  if (cache.size >= 100) cache.delete(cache.keys().next().value);
  cache.set(key, profile);
  return profile;
}
export function noteDictionaryEntries(profile) {
  if (profile.mode !== "word") return [];
  return [
    {
      forms: profile.examples.map((example) => example.focus),
      generated: true,
      model: profile.provenance.model,
      meanings: [
        {
          partOfSpeech: profile.partOfSpeech,
          definitions: profile.examples.map((example) => ({
            definition: profile.definition,
            example: example.sentence,
            exampleTranslation: example.translation,
            translations: [profile.meaningVi],
            generated: true,
          })),
        },
      ],
      provider: "AI-generated",
      providerUrl: "https://aistudio.google.com/",
    },
  ];
}
