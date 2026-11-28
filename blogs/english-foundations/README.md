# English Foundations sources

This folder contains the source data and generator for the published English Foundations collection. Astro reads the generated articles from `src/content/blog/english-foundations/`; moving these sources does not change article URLs.

Explanations and answer rationales are Vietnamese. Examples, exercise instructions and question stems are English. The collection contains 55 lessons, 1,000 questions, a 315-entry foundation vocabulary dataset and a 40-question, 30-minute self-test. The random-word tool uses a separate 62,602-headword WordNet dictionary with definitions for every entry.

## Random vocabulary source

`scripts/prepare-wide-vocabulary.mjs` extracts entries from a pinned WordNet 3.1 mirror, retaining lowercase headwords of 4–20 letters with actual definitions and excluding capitalized proper-name senses and the foundation bank. It follows index sense order, keeps up to three senses and retains only source examples containing the exact headword. 15,724 headwords have such examples. This is not CEFR grading or Oxford content. Input checksums, revision, filters and counts are recorded in `public/assets/learning/wordlist/SOURCE.json`; the full Princeton WordNet license is redistributed alongside the data.

The script writes 26 self-hosted, content-hashed JSON shards (under 430 KB each before compression) and `src/data/english-wide-vocabulary.json`. Normal builds require no network requests. The browser loads one shard per set, selects 20 distinct entries and avoids the last 2,000 selections when session storage is available. Initial HTML contains 20 words and embedded definitions; shared module state registers the displayed entries for immediate dictionary lookup. External failures never replace an available WordNet definition with a not-found error. Shards remain larger than the history window; failed loads preserve the current set. The batch size is shared through `src/data/english-vocabulary-settings.js`; existing article URLs remain stable.

The default mode selects only the 15,724 entries with source examples; the full 62,602-word mode remains available. Static HTML also uses the example-backed subset. Each row shows an example, highlights the headword, offers device speech and pairs it with that sense's definition. Shard selection is weighted by the chosen subset; exhausted example pools advance to another shard without repeating recent words. Dictionary examples use the same presentation. An external response with no examples does not replace an available local meaning/example pair.

Successful dictionary lookups also publish up to three source-backed examples to the vocabulary list. They retain their own definitions, source/license links and API-provided inflected forms for highlighting. Current rows update immediately; a bounded shared cache reapplies examples when a row is recreated. Empty/error responses do not erase previously loaded context.

Missing examples in the current 20-word set load automatically through the dictionary API, with three workers. Entries already containing examples skip the request. A shared request/cache service deduplicates background and explicit lookup requests; cancellation is per consumer, so replacing a word set does not abort an active dictionary lookup. A new set or page exit cancels obsolete background requests. Background loading never calls MyMemory. Unavailable examples show a concise state instead of fabricated sentences.

Example source/provider/license links are grouped by word inside the existing “Nguồn từ vựng” disclosure, rather than repeated beneath the reading examples. The disclosure tracks the current word set and deduplicates repeated lookups.

Reader-dictionary source lines use smaller muted text and combine provider and license links on one line. Repeated citations within English entries are deduplicated.

Free-form reader lookup uses FreeDictionaryAPI.com (Wiktionary, CC BY-SA 4.0) first, with visible source/provider/license links, then the previous dictionaryapi.dev service as a fallback. Responses share one request between English meanings and Vietnamese translations. Vietnamese dictionary translations are preferred over MyMemory machine translation. Network enrichment is optional for random-word English definitions; no paid keys are embedded. Each dictionary provider has a four-second timeout and responses are cached in memory.

Run `node scripts/prepare-wide-vocabulary.mjs` only when regenerating this dataset, then regenerate the collection and build as below.

`npm run check:dictionary` validates every extracted entry, example/headword matching, shard sizes, API normalization, Vietnamese sense mapping and fallback behavior. The deployment workflow runs it before building.

## Editing

- `curriculum.mjs`: lesson order, grade groups and stable URLs.
- `grade-intros.mjs`, `grade-teaching-vi.mjs`, `grade-teaching.mjs`: introductions, explanations, formulas and examples. The English base provides shared patterns and examples used by the Vietnamese teaching notes.
- `topic-reference.mjs`, `irregular-verbs.mjs`: reference tables, exceptions and irregular verbs.
- `grade-practice.mjs`, `extra-practice.mjs`, `extra-practice-advanced.mjs`, `practice-text.mjs`: questions, explicit answer alternatives and separate instruction/question fields.
- `vocabulary.mjs`: the complete vocabulary dataset with English definitions, Vietnamese meanings and context sentences.
- `dictionary.mjs`, `dictionary-en.json`: the reader dictionary template and interface translations. Its speech import resolves after generation into `src/scripts`.
- `legacy-redirects.mjs`: metadata retained for old unlisted preview aliases, without the obsolete prototype articles.

Tense guides live in `src/data/english-tense-guide.ts` and `src/data/english-tense-vi.ts`. Pronunciation data and per-entry provenance live in `src/data/english-pronunciation.json`. Vocabulary meanings/examples are original study material, with Oxford links for reference; they are not Oxford dictionary extracts.

## Generate and build

Use Node 24 to regenerate articles after editing source data:

```powershell
node blogs/english-foundations/generate-curriculum.mjs
npm run build
```

The generator writes the MDX articles, `src/scripts/reader-dictionary.mjs` and `src/data/reader-vocabulary.json`. The latter retains the existing 160-word local dictionary fallback and includes only the fields the reader needs, keeping the full vocabulary dataset out of the client bundle.

Approved articles use `draft: false` and appear in production, RSS and the sitemap. The old unlisted aliases remain drafts; `SHOW_DRAFTS=1` includes them in a local build. GitHub Actions builds and deploys `main` to GitHub Pages.

## Supporting assets

Illustrations use self-hosted Tabler icons under `src/assets/learning/tabler/` with their MIT licence. Pronunciation uses device voices; no TTS API key is required. Asset preparation scripts live in `scripts/`.
