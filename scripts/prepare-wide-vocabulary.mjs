import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";
import { vocabulary } from "../blogs/english-foundations/vocabulary.mjs";

// Pinned upstream input; no network access is needed during normal Astro builds.
const revision = "20f5cc9b3f0ccc8ce45d814c532b7c2031bba31c";
const source = `https://raw.githubusercontent.com/dwyl/english-words/${revision}/`;
async function download(file) {
  const response = await fetch(source + file);
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  return response.text();
}
const [raw, license] = await Promise.all([
  download("words_alpha.txt"),
  download("LICENSE.md"),
]);
const known = new Set(vocabulary.map((word) => word.term.toLowerCase()));
const words = [...new Set(raw.trim().split(/\s+/))].filter(
  (word) => /^[a-z]{4,20}$/.test(word) && !known.has(word),
);
// Hash ordering spreads the alphabet across equal-sized shards. Choosing a
// global random index gives every eligible word the same probability.
const hashes = new Map(
  words.map((word) => [word, createHash("sha256").update(word).digest("hex")]),
);
words.sort((a, b) => hashes.get(a).localeCompare(hashes.get(b)));
// Balance the final shard too: each shard must comfortably exceed the
// 2,000-word recent-history window, even after repeated visits.
const size = Math.ceil(words.length / Math.ceil(words.length / 6000));
const root = new URL("../public/assets/learning/wordlist/", import.meta.url);
await mkdir(root, { recursive: true });
const files = [];
for (let offset = 0; offset < words.length; offset += size) {
  const part = words.slice(offset, offset + size);
  const contents = JSON.stringify(part) + "\n";
  const hash = createHash("sha256").update(contents).digest("hex").slice(0, 12);
  const name = `${files.length}-${hash}.json`;
  await writeFile(new URL(name, root), contents);
  files.push({ url: `/assets/learning/wordlist/${name}`, count: part.length });
}
await writeFile(new URL("LICENSE.txt", root), license);
const activeFiles = new Set(files.map((file) => file.url.split("/").pop()));
for (const name of await readdir(root)) {
  if (/^\d+-[a-f0-9]{12}\.json$/.test(name) && !activeFiles.has(name)) {
    await unlink(new URL(name, root));
  }
}
const metadata = {
  source: "https://github.com/dwyl/english-words",
  revision,
  sha256: createHash("sha256").update(raw).digest("hex"),
  license: "Unlicense",
  filter:
    "Lowercase alphabetic words of 4–20 letters, excluding the existing 315-word foundation bank. Includes inflections, rare and specialist words; not CEFR graded.",
  count: words.length,
  shardSize: size,
  files,
  initial: words
    .filter((_, i) => i % Math.floor(words.length / 100) === 0)
    .slice(0, 100),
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
  `Prepared ${words.length.toLocaleString("en-US")} words in ${files.length} self-hosted shards.`,
);
