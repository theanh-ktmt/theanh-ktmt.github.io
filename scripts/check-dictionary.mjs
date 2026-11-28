import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { exampleParts } from "../src/scripts/vocabulary-example.js";
import {
  rememberContext,
  findContext,
  onContext,
} from "../src/scripts/vocabulary-context.js";
import {
  normalizeWiktionary,
  lookupDictionary,
  vietnameseSenses,
} from "../src/scripts/reader-dictionary-api.js";
import {
  isDictionaryEntry,
  registerLocalEntries,
  findLocalEntry,
} from "../src/scripts/local-english-dictionary.js";

const manifest = JSON.parse(
  await readFile(
    new URL("../src/data/english-wide-vocabulary.json", import.meta.url),
    "utf8",
  ),
);
const seen = new Set();
let exampleCount = 0;
for (const file of manifest.files) {
  const raw = await readFile(
    new URL("../public" + file.url, import.meta.url),
    "utf8",
  );
  assert.ok(
    Buffer.byteLength(raw) < 430000,
    "Keep individual dictionary loads bounded",
  );
  const entries = JSON.parse(raw);
  assert.equal(entries.length, file.count);
  const withExamples = entries.filter((entry) =>
    entry.senses.some((sense) => sense.example),
  ).length;
  assert.equal(withExamples, file.withExamples);
  exampleCount += withExamples;
  assert.ok(
    entries.length > 2100,
    "Each shard must exceed recent history plus a new set",
  );
  for (const entry of entries) {
    assert.ok(
      isDictionaryEntry(entry),
      "Every sampled term must have dictionary meanings",
    );
    assert.ok(!seen.has(entry.term), "No duplicate headwords");
    seen.add(entry.term);
    for (const sense of entry.senses)
      if (sense.example) {
        assert.match(
          sense.example,
          new RegExp(`\\b${entry.term}\\b`, "i"),
          "Examples must contain their headword",
        );
      }
  }
}
assert.equal(seen.size, manifest.count);
assert.equal(exampleCount, manifest.withExamples);
assert.equal(
  manifest.initial.length,
  100,
  "Static HTML needs a complete set of 100 words",
);
assert.ok(
  manifest.initial.every((entry) =>
    entry.senses.some((sense) => sense.example),
  ),
  "Every initial word must show context",
);
assert.deepEqual(exampleParts("A bright light in daylight.", "light"), [
  { text: "A bright ", match: false },
  { text: "light", match: true },
  { text: " in daylight.", match: false },
]);
assert.equal(exampleParts("TEST and testing", "test")[0].match, true);
assert.equal(
  exampleParts("The car was impounded.", "impound", ["impounded"])[1].match,
  true,
);
let contextUpdates = 0;
const unsubscribe = onContext((word) => {
  if (word === "impound") contextUpdates++;
});
const impound = [
  {
    forms: ["impounded"],
    meanings: [
      {
        definitions: [
          {
            definition: "To put in a pound.",
            example: "His car was impounded.",
          },
          { definition: "To hold back.", example: "Water impounded by a dam." },
          {
            definition: "To retain in custody.",
            example: "They impound stray cattle.",
          },
        ],
      },
    ],
    sourceUrls: ["https://en.wiktionary.org/wiki/impound"],
  },
];
rememberContext("IMPOUND", impound);
assert.equal(findContext("impound").length, 3);
assert.equal(findContext("impound")[1].definition, "To hold back.");
rememberContext("impound", []);
assert.equal(
  findContext("impound").length,
  3,
  "Empty lookups must retain previously loaded examples",
);
assert.equal(contextUpdates, 1);
unsubscribe();
assert.ok(seen.size > 50000, "Retain broad coverage");
registerLocalEntries(manifest.initial);
assert.ok(
  findLocalEntry(manifest.initial[0].term.toUpperCase()).senses[0].definition,
);

const fixture = {
  entries: [
    {
      language: { code: "en" },
      partOfSpeech: "noun",
      pronunciations: [{ type: "ipa", text: "/test/" }],
      senses: [
        {
          definition: "A network path.",
          translations: [{ language: { code: "vi" }, word: "định tuyến" }],
          examples: ["The routing is correct."],
          subsenses: [],
        },
      ],
    },
  ],
  source: {
    url: "https://en.wiktionary.org/wiki/routing",
    license: {
      name: "CC BY-SA 4.0",
      url: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
};
const normalized = normalizeWiktionary(fixture);
assert.equal(
  normalized[0].meanings[0].definitions[0].example,
  "The routing is correct.",
);
assert.equal(normalized[0].provider, "FreeDictionaryAPI.com");
assert.equal(vietnameseSenses(normalized)[0].meaning, "định tuyến");
assert.deepEqual(
  normalizeWiktionary({ entries: [{ language: { code: "fr" }, senses: [] }] }),
  [],
);
assert.deepEqual(
  normalizeWiktionary({
    entries: [{ language: { code: "en" }, senses: [{ definition: "" }] }],
  }),
  [],
);
const signal = new AbortController().signal;
const calls = [];
assert.deepEqual(
  await lookupDictionary(
    "routing",
    async (url) => {
      calls.push(url);
      return fixture;
    },
    signal,
  ),
  normalized,
);
assert.equal(
  calls.length,
  1,
  "Successful primary lookup must not call fallback",
);
const fallback = [
  { meanings: [{ definitions: [{ definition: "A fallback meaning." }] }] },
];
let requests = 0;
assert.deepEqual(
  await lookupDictionary(
    "routing",
    async () => {
      if (++requests === 1) throw Error("404");
      return fallback;
    },
    signal,
  ),
  fallback,
);
assert.equal(requests, 2);
let emptyRequests = 0;
assert.deepEqual(
  await lookupDictionary(
    "routing",
    async () => (++emptyRequests === 1 ? { entries: [] } : fallback),
    signal,
  ),
  fallback,
);
assert.equal(
  emptyRequests,
  2,
  "An empty primary response should also use fallback",
);
const cancelled = new AbortController();
cancelled.abort();
let cancelledRequests = 0;
await assert.rejects(
  lookupDictionary(
    "routing",
    async () => {
      cancelledRequests++;
      throw Error("Aborted");
    },
    cancelled.signal,
  ),
);
assert.equal(
  cancelledRequests,
  1,
  "Cancelled requests should not start a fallback",
);
await assert.rejects(
  lookupDictionary("missing", async () => ({ entries: [] }), signal),
);
console.log(
  `PASS ${manifest.count.toLocaleString("en-US")} defined headwords, valid examples, bounded shards, dictionary registration, primary/fallback providers and Vietnamese sense mapping.`,
);
