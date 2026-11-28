import {
  isDictionaryEntry,
  registerLocalEntries,
} from "./local-english-dictionary.js";
interface Word {
  term: string;
  senses: { pos: string; definition: string; example?: string }[];
}
interface Manifest {
  count: number;
  shardSize: number;
  files: { url: string; count: number }[];
}

export function mountWideWordBank(bank: HTMLElement) {
  const manifest: Manifest = JSON.parse(
    bank.querySelector("[data-word-manifest]")!.textContent!,
  );
  const search = bank.querySelector<HTMLInputElement>("[data-word-search]")!;
  const shuffleButton = bank.querySelector<HTMLButtonElement>(
    "[data-shuffle-words]",
  )!;
  const more = bank.querySelector<HTMLButtonElement>("[data-more-words]")!;
  const status = bank.querySelector<HTMLElement>("[data-word-status]")!;
  const list = bank.querySelector<HTMLUListElement>(".ef-word-list")!;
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
  let limit = 20;
  let setNumber = 0;
  let busy = false;

  function render() {
    const query = search.value.trim().toLowerCase();
    const rows = [...list.querySelectorAll<HTMLElement>("[data-word]")];
    const matches = rows.filter((row) => row.dataset.term!.includes(query));
    rows.forEach((row) => {
      row.hidden = true;
    });
    matches.slice(0, limit).forEach((row) => {
      row.hidden = false;
    });
    more.hidden = matches.length <= limit;
    status.textContent = `${Math.min(limit, matches.length)}/${matches.length} từ${query ? " khớp" : ""} · nguồn ${manifest.count.toLocaleString("en-US")} từ`;
  }

  const speechTemplate = bank
    .querySelector<HTMLButtonElement>("[data-speak]")!
    .cloneNode(true) as HTMLButtonElement;
  function row(word: string) {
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
    return li;
  }

  async function shuffle() {
    if (busy) return;
    busy = true;
    shuffleButton.disabled = true;
    bank.setAttribute("aria-busy", "true");
    status.textContent = "Đang chọn 100 từ mới…";
    try {
      // Weight shards by size so the shorter final shard is not overrepresented.
      const index = Math.floor(Math.random() * manifest.count);
      const file = manifest.files[Math.floor(index / manifest.shardSize)];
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
      const seen = new Set(recent);
      const pool = words!.filter((word) => !seen.has(word.term));
      if (pool.length < 100) throw new Error("Insufficient new words");
      // Partial Fisher–Yates: 100 distinct words without favoring sorted prefixes.
      for (let i = 0; i < 100; i++) {
        const j = i + Math.floor(Math.random() * (pool.length - i));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const selected = pool.slice(0, 100);
      registerLocalEntries(selected);
      list.replaceChildren(...selected.map((word) => row(word.term)));
      recent = [...recent, ...selected.map((word) => word.term)].slice(-2000);
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(recent));
      } catch {
        /* Optional history. */
      }
      setNumber++;
      bank.dataset.wordSet = String(setNumber);
      search.value = "";
      limit = 20;
      render();
    } catch {
      // Preserve the previous set (or static HTML) if offline or a request fails.
      render();
      status.textContent +=
        " · Chưa tải được bộ mới. Bạn vẫn có thể học bộ hiện tại hoặc thử lại.";
    } finally {
      busy = false;
      shuffleButton.disabled = false;
      bank.removeAttribute("aria-busy");
    }
  }
  shuffleButton.addEventListener("click", shuffle);
  search.addEventListener("input", () => {
    limit = 20;
    render();
  });
  more.addEventListener("click", () => {
    limit += 20;
    render();
  });
  render();
  shuffle();
}
