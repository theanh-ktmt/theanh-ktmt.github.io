import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import {
  normalizeInput,
  generateProfile,
  DEFAULT_MODEL,
  FALLBACK_MODEL,
} from "../server/learning-ai/model.mjs";
import { readLearningKey } from "./lib/learning-key.mjs";
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? undefined : process.argv[i + 1];
};
const limit = Number(arg("--limit") || 20);
if (!Number.isInteger(limit) || limit < 1 || limit > 100)
  throw Error("Limit must be between 1 and 100.");
const apiKey = await readLearningKey(
  arg("--key-file") || process.env.GEMINI_KEY_FILE,
);
if (!apiKey)
  throw Error(
    "Set GEMINI_API_KEY or provide --key-file. Credential contents are never logged.",
  );
const model = process.env.LEARNING_MODEL || DEFAULT_MODEL;
const root = new URL("../public/assets/learning/ai/", import.meta.url);
await mkdir(root, { recursive: true });
const manifestPath = new URL(
  "../src/data/learning-ai-manifest.json",
  import.meta.url,
);
let manifest;
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  manifest = { version: 1, entries: {} };
}
const bank = JSON.parse(
  await readFile(
    new URL("../src/data/english-wide-vocabulary.json", import.meta.url),
    "utf8",
  ),
);
const requested = arg("--words")
  ?.split(",")
  .map((word) => word.trim().toLowerCase())
  .filter(Boolean);
const candidates = [
  ...new Set(
    requested || ["impound", "bank", ...bank.initial.map((word) => word.term)],
  ),
];
if (
  !requested &&
  candidates.filter((word) => !manifest.entries[word]).length < limit
)
  for (const file of bank.files) {
    const words = JSON.parse(
      await readFile(new URL("../public" + file.url, import.meta.url), "utf8"),
    );
    for (const word of words)
      if (!manifest.entries[word.term] && !candidates.includes(word.term))
        candidates.push(word.term);
    if (candidates.filter((word) => !manifest.entries[word]).length >= limit)
      break;
  }
const definitions = new Map();
const wanted = candidates
  .filter((word) => !manifest.entries[word])
  .slice(0, limit);
for (const file of bank.files) {
  const words = JSON.parse(
    await readFile(new URL("../public" + file.url, import.meta.url), "utf8"),
  );
  for (const word of words)
    if (wanted.includes(word.term))
      definitions.set(word.term, word.senses[0].definition);
}
let count = 0;
for (const word of wanted) {
  if (!/^[a-z]+(?:['-][a-z]+)*$/.test(word))
    throw Error("Invalid seed headword.");
  const input = normalizeInput({
    text: word,
    definition: definitions.get(word) || "",
  });
  let profile;
  try {
    profile = await generateProfile(input, { apiKey, model });
  } catch (error) {
    if (
      ![
        "invalid_model_output",
        "incomplete_model_output",
        "upstream_unavailable",
      ].includes(error.code)
    ) {
      console.log(
        `Stopped: ${error.code || "generation_failed"}; completed ${count} entries.`,
      );
      process.exitCode = 1;
      break;
    }
    try {
      profile = await generateProfile(input, { apiKey, model: FALLBACK_MODEL });
    } catch (fallbackError) {
      console.log(
        `Stopped: ${fallbackError.code || "generation_failed"}; completed ${count} entries.`,
      );
      process.exitCode = 1;
      break;
    }
  }
  const body = JSON.stringify(profile, null, 2) + "\n";
  const hash = createHash("sha256").update(body).digest("hex").slice(0, 12);
  const file = `${word}-${hash}.json`;
  await writeFile(new URL(file, root), body);
  manifest.entries[word] = `/assets/learning/ai/${file}`;
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(
    `Prepared ${++count}/${wanted.length}: ${word} (${profile.provenance.model}).`,
  );
  if (count < wanted.length)
    await new Promise((resolve) => setTimeout(resolve, 6500));
}
console.log(
  `Saved ${Object.keys(manifest.entries).length} learning notes; no API key included.`,
);
