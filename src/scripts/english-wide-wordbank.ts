import {
  isDictionaryEntry,
  registerLocalEntries,
} from "./local-english-dictionary.js";
import { contextExample } from "./vocabulary-example.js";
import {
  findContext,
  onContext,
  rememberContext,
} from "./vocabulary-context.js";
import { fetchDictionary } from "./reader-dictionary-api.js";
import { WORD_BATCH_SIZE } from "../data/english-vocabulary-settings.js";
import {
  loadLearningNote,
  noteDictionaryEntries,
} from "./learning-ai-client.js";
interface Word {
  term: string;
  senses: { pos: string; definition: string; example?: string }[];
}
interface Manifest {
  count: number;
  withExamples: number;
  shardSize: number;
  files: { url: string; count: number; withExamples: number }[];
}

export function mountWideWordBank(bank: HTMLElement) {
  const manifest: Manifest = JSON.parse(
    bank.querySelector("[data-word-manifest]")!.textContent!,
  );
  const search = bank.querySelector<HTMLInputElement>("[data-word-search]")!;
  const mode = bank.querySelector<HTMLSelectElement>("[data-word-mode]")!;
  let activeMode = mode.value;
  const shuffleButton = bank.querySelector<HTMLButtonElement>(
    "[data-shuffle-words]",
  )!;
  const status = bank.querySelector<HTMLElement>("[data-word-status]")!;
  const list = bank.querySelector<HTMLUListElement>(".ef-word-list")!;
  const sourceList = bank.querySelector<HTMLElement>(
    "[data-word-context-sources]",
  )!;
  registerLocalEntries(
    JSON.parse(bank.querySelector("[data-word-initial]")!.textContent!),
  );
  const storageKey = "english-wide-words-v2";
  const cache = new Map<string, Word[]>();
  let recent: string[] = [];
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored))
      recent = stored.filter((w) => typeof w === "string").slice(-2000);
  } catch {
    /* Storage may be disabled. Sampling still works. */
  }
  let setNumber = 0;
  let busy = false;
  let exampleController: AbortController | undefined;
  window.addEventListener("pagehide", () => exampleController?.abort());

  function render() {
    const query = search.value.trim().toLowerCase();
    const rows = [...list.querySelectorAll<HTMLElement>("[data-word]")];
    const matches = rows.filter((row) => row.dataset.term!.includes(query));
    rows.forEach((row) => {
      row.hidden = true;
    });
    matches.forEach((row) => {
      row.hidden = false;
    });
    const count =
      activeMode === "examples" ? manifest.withExamples : manifest.count;
    status.textContent = `${matches.length}/${WORD_BATCH_SIZE} từ${query ? " khớp" : ""} · nguồn ${count.toLocaleString("en-US")} từ${activeMode === "examples" ? " có ví dụ" : ""}`;
  }

  const speechTemplate = bank
    .querySelector<HTMLButtonElement>("[data-speak]")!
    .cloneNode(true) as HTMLButtonElement;
  function updateContext(li: HTMLElement, word: string) {
    const examples = findContext(word);
    if (!examples?.length) return;
    li.querySelectorAll(
      ":scope > .vocabulary-example, :scope > .vocabulary-context-sources, :scope > [data-example-status]",
    ).forEach((element) => element.remove());
    const sources = new Map<string, string>();
    const addSource = (label: string, value: string | undefined) => {
      try {
        const url = new URL(value || "");
        if (url.protocol === "https:") sources.set(url.href, label);
      } catch {
        /* Optional source. */
      }
    };
    for (const sense of examples) {
      const example = contextExample(sense.example, word, sense.forms);
      if (sense.kind === "ai")
        example.querySelector("figcaption")!.textContent = "AI example";
      example.dataset.contextSource = "remote";
      const definition = document.createElement("p");
      definition.className = "vocabulary-example-sense";
      definition.lang = "en";
      definition.textContent = sense.definition;
      example.append(definition);
      if (sense.translation) {
        const translation = document.createElement("p");
        translation.lang = "vi";
        translation.className = "vocabulary-example-sense";
        translation.textContent = sense.translation;
        example.append(translation);
      }
      li.append(example);
      addSource("Source", sense.source);
      addSource(sense.provider || "", sense.providerUrl);
      addSource(sense.license?.name || "License", sense.license?.url);
    }
    if (sources.size) {
      const attribution = document.createElement("p");
      attribution.className = "small muted";
      attribution.dataset.contextFor = word;
      const term = document.createElement("strong");
      term.lang = "en";
      term.textContent = word;
      attribution.append(term, ": ");
      let first = true;
      for (const [url, label] of sources) {
        if (!first) attribution.append(" · ");
        first = false;
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = label;
        attribution.append(link);
      }
      sourceList.querySelector(`[data-context-for="${word}"]`)?.remove();
      sourceList.append(attribution);
    }
  }
  onContext((word: string) => {
    for (const li of list.querySelectorAll<HTMLElement>("[data-word]")) {
      if (li.dataset.term === word) updateContext(li, word);
    }
  });
  for (const li of list.querySelectorAll<HTMLElement>("[data-word]"))
    updateContext(li, li.dataset.term!);
  function row(entry: Word) {
    const word = entry.term;
    const li = document.createElement("li");
    li.dataset.word = "";
    li.dataset.term = word;
    const heading = document.createElement("div");
    heading.className = "ef-word-heading";
    const title = document.createElement("strong");
    title.lang = "en";
    title.textContent = word;
    const voice = speechTemplate.cloneNode(true) as HTMLButtonElement;
    voice.dataset.speak = word;
    voice.setAttribute("aria-label", "Listen: " + word);
    voice.setAttribute("aria-pressed", "false");
    voice.disabled = false;
    const lookup = document.createElement("button");
    lookup.type = "button";
    lookup.className = "ef-word-lookup";
    lookup.dataset.dictionaryWord = word;
    lookup.textContent = "Tra nghĩa";
    const link = document.createElement("a");
    link.href =
      "https://www.oxfordlearnersdictionaries.com/search/english/?q=" +
      encodeURIComponent(word);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Oxford ↗";
    link.setAttribute("aria-label", "Look up " + word + " in Oxford");
    heading.append(title, voice, lookup, link);
    li.append(heading);
    const sense = entry.senses.find((item) => item.example);
    if (sense?.example) {
      const example = contextExample(sense.example, word);
      const definition = document.createElement("p");
      definition.className = "vocabulary-example-sense";
      definition.lang = "en";
      definition.textContent = sense.definition;
      example.append(definition);
      li.append(example);
    }
    updateContext(li, word);
    return li;
  }

  function prefetchExamples(selected: Word[]) {
    exampleController?.abort();
    exampleController = new AbortController();
    const { signal } = exampleController;
    const queue = selected.filter(
      (word) =>
        !word.senses.some((sense) => sense.example) && !findContext(word.term),
    );
    const rows = new Map(
      [...list.querySelectorAll<HTMLElement>("[data-word]")].map((li) => [
        li.dataset.term!,
        li,
      ]),
    );
    const hints = new Map<string, HTMLElement>();
    for (const word of queue) {
      const hint = document.createElement("p");
      hint.dataset.exampleStatus = "";
      hint.className = "ef-wordbank-hint";
      hint.textContent = "Đang tải ví dụ…";
      rows.get(word.term)?.append(hint);
      hints.set(word.term, hint);
    }
    let next = 0;
    async function worker() {
      while (!signal.aborted && next < queue.length) {
        const word = queue[next++];
        const hint = hints.get(word.term)!;
        try {
          let entries = [];
          try {
            entries = await fetchDictionary(word.term, signal);
          } catch {
            if (signal.aborted) return;
          }
          if (signal.aborted) return;
          rememberContext(word.term, entries);
          if (!findContext(word.term)) {
            hint.textContent = "Đang bổ sung ví dụ…";
            const note = await loadLearningNote(
              { text: word.term, definition: word.senses[0].definition },
              { signal, generate: true },
            );
            if (signal.aborted) return;
            if (note) rememberContext(word.term, noteDictionaryEntries(note));
            if (!findContext(word.term) && hint.isConnected)
              hint.textContent = "Chưa có ví dụ từ nguồn tra cứu.";
          }
        } catch {
          if (signal.aborted) return;
          if (hint.isConnected)
            hint.textContent = "Chưa tải được ví dụ. Tra nghĩa để thử lại.";
        }
      }
    }
    // Only missing examples, at most three requests at once; no background calls to the translation service.
    void Promise.all(Array.from({ length: Math.min(3, queue.length) }, worker));
  }

  async function shuffle() {
    if (busy) return;
    busy = true;
    shuffleButton.disabled = true;
    mode.disabled = true;
    const requestedMode = mode.value;
    bank.setAttribute("aria-busy", "true");
    status.textContent = `Đang chọn ${WORD_BATCH_SIZE} từ mới…`;
    try {
      // Weight shards by eligible entries in the chosen mode.
      const key = requestedMode === "examples" ? "withExamples" : "count";
      let index = Math.floor(Math.random() * manifest[key]);
      let start = 0;
      while (index >= manifest.files[start][key])
        index -= manifest.files[start++][key];
      const seen = new Set(recent);
      let pool: Word[] = [];
      for (let attempt = 0; attempt < manifest.files.length; attempt++) {
        const file = manifest.files[(start + attempt) % manifest.files.length];
        if (!file[key]) continue;
        let words = cache.get(file.url);
        if (!words) {
          const response = await fetch(file.url, {
            signal: AbortSignal.timeout(12000),
          });
          if (!response.ok) throw new Error("Word list unavailable");
          const data: unknown = await response.json();
          if (
            !Array.isArray(data) ||
            data.length !== file.count ||
            !data.every(isDictionaryEntry)
          )
            throw new Error("Invalid word list");
          words = data;
          if (cache.size >= 4) cache.delete(cache.keys().next().value!);
          cache.set(file.url, words!);
        }
        pool = words!.filter(
          (word) =>
            !seen.has(word.term) &&
            (requestedMode !== "examples" ||
              word.senses.some((sense) => sense.example)),
        );
        if (pool.length >= WORD_BATCH_SIZE) break;
      }
      if (pool.length < WORD_BATCH_SIZE)
        throw new Error("Insufficient new words");
      // Partial Fisher–Yates: distinct words without favoring sorted prefixes.
      for (let i = 0; i < WORD_BATCH_SIZE; i++) {
        const j = i + Math.floor(Math.random() * (pool.length - i));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const selected = pool.slice(0, WORD_BATCH_SIZE);
      registerLocalEntries(selected);
      sourceList.replaceChildren();
      list.replaceChildren(...selected.map(row));
      recent = [...recent, ...selected.map((word) => word.term)].slice(-2000);
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(recent));
      } catch {
        /* Optional history. */
      }
      setNumber++;
      bank.dataset.wordSet = String(setNumber);
      activeMode = requestedMode;
      search.value = "";
      render();
      prefetchExamples(selected);
    } catch {
      mode.value = activeMode;
      // Preserve the previous set (or static HTML) if offline or a request fails.
      render();
      status.textContent +=
        " · Chưa tải được bộ mới. Bạn vẫn có thể học bộ hiện tại hoặc thử lại.";
    } finally {
      busy = false;
      shuffleButton.disabled = false;
      mode.disabled = false;
      bank.removeAttribute("aria-busy");
    }
  }
  shuffleButton.addEventListener("click", shuffle);
  mode.addEventListener("change", shuffle);
  search.addEventListener("input", () => {
    render();
  });
  render();
  shuffle();
}
