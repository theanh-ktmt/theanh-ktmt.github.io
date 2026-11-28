import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { vocabulary } from "../blogs/english-foundations/vocabulary.mjs";
import { WORD_BATCH_SIZE } from "../src/data/english-vocabulary-settings.js";

// Pinned WordNet 3.1 mirror. Normal Astro builds use only generated local files.
const revision = "9e5cbc56523450c50d6655c8ba47bcb9fabf7935";
const source = `https://raw.githubusercontent.com/moos/wordnet-db/${revision}/`;
const checksum = (text) => createHash("sha256").update(text).digest("hex");
const checksums = {};
async function download(file) {
  const response = await fetch(source + file, {
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  const text = await response.text();
  checksums[file] = checksum(text);
  return text;
}
const parts = ["noun", "verb", "adj", "adv"];
const inputs = await Promise.all(
  parts.map(async (part) => ({
    part,
    data: await download(`dict/data.${part}`),
    index: await download(`dict/index.${part}`),
  })),
);
const license = await download("LICENSE");
const known = new Set(vocabulary.map((word) => word.term.toLowerCase()));
const entries = new Map();
const eligible = (word) => /^[a-z]{4,20}$/.test(word) && !known.has(word);

for (const { part, data, index } of inputs) {
  const synsets = new Map();
  for (const line of data.split(/\r?\n/)) {
    if (!/^\d{8} /.test(line)) continue;
    const separator = line.indexOf("|");
    assert.ok(separator > 0, "Missing WordNet gloss");
    const fields = line.slice(0, separator).trim().split(/\s+/);
    const count = parseInt(fields[3], 16);
    const lemmas = Array.from({ length: count }, (_, i) =>
      fields[4 + i * 2].replace(/\((?:a|p|ip)\)$/, ""),
    );
    const gloss = line.slice(separator + 1).trim();
    const definition = gloss.split(/;\s*"/)[0].trim();
    const examples = [...gloss.matchAll(/(?:^|;\s*)"([^"]+)"/g)].map(
      (match) => match[1],
    );
    if (definition) synsets.set(fields[0], { lemmas, definition, examples });
  }
  // Index offsets are in WordNet sense order, rather than data-file order.
  for (const line of index.split(/\r?\n/)) {
    if (!line || /^\s/.test(line)) continue;
    const fields = line.trim().split(/\s+/);
    const word = fields[0];
    if (!eligible(word)) continue;
    const pointerCount = Number(fields[3]);
    const offsets = fields.slice(6 + pointerCount);
    for (const offset of offsets) {
      const sense = synsets.get(offset);
      // Do not turn capitalized proper names into random lowercase words.
      if (!sense || !sense.lemmas.includes(word)) continue;
      const entry = entries.get(word) || { term: word, senses: [] };
      if (
        entry.senses.length >= 3 ||
        entry.senses.some((item) => item.definition === sense.definition)
      )
        continue;
      // Synset examples may use a different synonym. Only show examples that
      // actually contain this headword; do not fabricate substitute sentences.
      const example = sense.examples.find((text) =>
        new RegExp(`\\b${word}\\b`, "i").test(text),
      );
      entry.senses.push({
        pos: { noun: "noun", verb: "verb", adj: "adjective", adv: "adverb" }[
          part
        ],
        definition: sense.definition,
        ...(example ? { example } : {}),
      });
      entries.set(word, entry);
    }
  }
}
const words = [...entries.values()];
assert.ok(words.length > 50000, "Unexpectedly small dictionary extraction");
assert.ok(
  words.every(
    (entry) =>
      entry.senses.length && entry.senses.every((sense) => sense.definition),
  ),
  "Every word must have a real definition",
);
const hashes = new Map(
  words.map((entry) => [entry.term, checksum(entry.term)]),
);
words.sort((a, b) => hashes.get(a.term).localeCompare(hashes.get(b.term)));
// Keep all shards larger than the recent-history window, including the last.
const size = Math.ceil(words.length / Math.ceil(words.length / 2500));
assert.ok(size > 2100);
const root = new URL("../public/assets/learning/wordlist/", import.meta.url);
await mkdir(root, { recursive: true });
const files = [];
for (let offset = 0; offset < words.length; offset += size) {
  const part = words.slice(offset, offset + size);
  assert.ok(part.length > 2100);
  const contents = JSON.stringify(part) + "\n";
  const name = `${files.length}-${checksum(contents).slice(0, 12)}.json`;
  await writeFile(new URL(name, root), contents);
  files.push({
    url: `/assets/learning/wordlist/${name}`,
    count: part.length,
    withExamples: part.filter((entry) =>
      entry.senses.some((sense) => sense.example),
    ).length,
  });
}
await writeFile(new URL("LICENSE.txt", root), license.replace(/[ \t]+$/gm, ""));
const activeFiles = new Set(files.map((file) => file.url.split("/").pop()));
for (const name of await readdir(root)) {
  if (/^\d+-[a-f0-9]{12}\.json$/.test(name) && !activeFiles.has(name))
    await unlink(new URL(name, root));
}
const exampleWords = words.filter((word) =>
  word.senses.some((sense) => sense.example),
);
const metadata = {
  source: "https://wordnet.princeton.edu/",
  mirror: "https://github.com/moos/wordnet-db",
  dataset: "WordNet 3.1",
  revision,
  checksums: Object.fromEntries(Object.entries(checksums).sort()),
  license: "Princeton WordNet License",
  filter:
    "Lowercase headwords of 4–20 letters with a nonempty dictionary definition; excludes capitalized proper-name senses and the foundation bank. Up to three senses per word. Only examples containing the exact headword are retained. Not CEFR graded.",
  count: words.length,
  withExamples: words.filter((word) =>
    word.senses.some((sense) => sense.example),
  ).length,
  shardSize: size,
  files,
  initial: exampleWords
    .filter(
      (_, i) => i % Math.floor(exampleWords.length / WORD_BATCH_SIZE) === 0,
    )
    .slice(0, WORD_BATCH_SIZE),
};
await writeFile(
  new URL("../src/data/english-wide-vocabulary.json", import.meta.url),
  JSON.stringify(metadata, null, 2) + "\n",
);
await writeFile(
  new URL("SOURCE.json", root),
  JSON.stringify(
    { ...metadata, initial: undefined, files: undefined },
    null,
    2,
  ) + "\n",
);
console.log(
  `Prepared ${words.length.toLocaleString("en-US")} defined words (${metadata.withExamples.toLocaleString("en-US")} with matching examples) in ${files.length} self-hosted shards.`,
);
