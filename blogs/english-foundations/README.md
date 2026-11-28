# English Foundations sources

This folder contains the source data and generator for the published English Foundations collection. Astro reads the generated articles from `src/content/blog/english-foundations/`; moving these sources does not change article URLs.

Explanations and answer rationales are Vietnamese. Examples, exercise instructions and question stems are English. The collection contains 55 lessons, 1,000 questions, a 315-entry foundation vocabulary dataset and a 40-question, 30-minute self-test. The random-word tool uses a separate 366,923-word open list for wider coverage.

## Random vocabulary source

`scripts/prepare-wide-vocabulary.mjs` downloads the pinned `dwyl/english-words` word list and Unlicense text, retaining lowercase alphabetic words of 4–20 letters and excluding the existing foundation vocabulary. The list includes inflections, archaic and specialist terms; it is not a CEFR-graded list or Oxford dictionary content. Exact revision, input checksum, filters and count are recorded in `public/assets/learning/wordlist/SOURCE.json`.

The script writes 62 self-hosted, content-hashed JSON shards and `src/data/english-wide-vocabulary.json`. Normal builds require no external requests. The browser loads one roughly 80 KB shard per new set, selects 100 distinct words, and avoids the last 2,000 selections in session storage when available. Shard selection is weighted by size. Initial HTML includes 100 words; request failures preserve the current set. Definitions and examples are fetched only when the reader opens the existing dictionary, which retains Oxford links as a fallback.

Run `node scripts/prepare-wide-vocabulary.mjs` only when regenerating this dataset, then regenerate the collection and build as below.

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
