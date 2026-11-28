import { stopSpeaking } from "./english-speech.js";
import { findLocalEntry } from "./local-english-dictionary.js";
import { fetchDictionary, vietnameseSenses } from "./reader-dictionary-api.js";
import { contextExample } from "./vocabulary-example.js";
import { rememberContext } from "./vocabulary-context.js";
import { selectionSentence } from "./lookup-context.js";
// Reader dictionary template, generated into src/scripts; no API keys or automatic page uploads.
export function lookupKind(text) {
  const normalized = text
    .trim()
    .replace(/^[“”"'‘’.,!?;:()\[\]]+|[“”"'‘’.,!?;:()\[\]]+$/g, "")
    .trim();
  return {
    text: /^[a-z]+(?:['’-][a-z]+)*$/i.test(normalized)
      ? normalized
      : text.trim(),
    kind: /^[a-z]+(?:['’-][a-z]+)*$/i.test(normalized) ? "word" : "translation",
  };
}
const cache = new Map();
function safeURL(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}
function el(tag, text, className) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (className) e.className = className;
  return e;
}
function link(label, url) {
  const a = el("a", label);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
async function json(url, signal) {
  if (cache.has(url)) return cache.get(url);
  const response = await fetch(url, {
    signal,
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  if (!response.ok)
    throw Error(
      response.status === 429
        ? "Dịch vụ đang giới hạn lượt tra. Hãy thử lại sau."
        : response.status === 404
          ? "Chưa tìm thấy từ này. Thử dạng nguyên mẫu hoặc link từ điển bên dưới."
          : "Chưa kết nối được dịch vụ. Bạn có thể dùng link tra cứu bên dưới.",
    );
  const data = await response.json();
  if (
    url.includes("mymemory") &&
    (Number(data.responseStatus) !== 200 || data.quotaFinished)
  )
    throw Error(
      "Dịch vụ dịch đã hết lượt miễn phí hoặc chưa trả được kết quả. Dùng Google Translate bên dưới nhé.",
    );
  if (cache.size >= 50) cache.delete(cache.keys().next().value);
  cache.set(url, data);
  return data;
}
function decode(text) {
  const node = document.createElement("textarea");
  node.innerHTML = String(text);
  return node.value;
}
// Listen shares the same device voice as lesson examples.
function pronunciation(text) {
  const root = el("div", undefined, "dictionary-pronunciation");
  const listen = el("button", "Listen");
  listen.type = "button";
  listen.dataset.speak = text;
  listen.setAttribute("aria-label", "Listen: " + text);
  listen.setAttribute("aria-pressed", "false");
  listen.title = "Device voice";
  root.append(listen);
  return { element: root, stop: stopSpeaking };
}
export function mountDictionary({ vocabulary = [] } = {}) {
  const launch = document.querySelector("#dictionary-launch");
  const action = document.querySelector("#selection-lookup");
  const dialog = document.querySelector("#dictionary");
  const input = document.querySelector("#dictionary-input");
  const form = document.querySelector("#dictionary-form");
  const result = document.querySelector("#dictionary-result");
  const hint = document.querySelector("#dictionary-mode");
  const sentenceInput = document.querySelector("#dictionary-context");
  const sentenceBadge = document.querySelector("#dictionary-context-badge");
  let selectedContext = "";
  let automaticContextFor = "";
  const setContext = (text) => {
    sentenceInput.value = text || "";
    sentenceBadge.hidden = !sentenceInput.value;
  };
  sentenceInput.addEventListener("input", () => {
    automaticContextFor = "";
    sentenceBadge.hidden = !sentenceInput.value.trim();
  });
  let activePronunciation;
  let selected = "",
    controller,
    sequence = 0,
    lastFocus = launch,
    timer;
  function open(value = "", context = "") {
    lastFocus = document.activeElement;
    if (!dialog.open) {
      if (matchMedia("(max-width: 700px)").matches) dialog.showModal();
      else dialog.show();
    }
    action.hidden = true;
    if (value) {
      setContext(context);
      automaticContextFor = context ? value.trim().toLowerCase() : "";
      input.value = value;
      run(value);
    } else {
      input.focus();
    }
  }
  launch.addEventListener("click", () => open(selected, selectedContext));
  document.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element
        ? event.target.closest("[data-dictionary-word]")
        : null;
    const word = button?.getAttribute("data-dictionary-word");
    if (word) {
      const example =
        button
          .closest("[data-word]")
          ?.querySelector(".vocabulary-example blockquote")
          ?.textContent?.trim() || "";
      open(word, example.slice(0, 700));
    }
  });
  action.addEventListener("pointerdown", (e) => e.preventDefault());
  launch.addEventListener("pointerdown", (e) => {
    if (selected) e.preventDefault();
  });
  action.addEventListener("click", () => open(selected, selectedContext));
  document
    .querySelector("#dictionary-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    activePronunciation?.stop();
    controller?.abort();
    sequence++;
    if (result.getAttribute("aria-busy") === "true") {
      result.replaceChildren(
        el("p", "Đã dừng tra cứu. Bấm Tra / Dịch để thử lại.", "muted"),
      );
    }
    result.removeAttribute("aria-busy");
    (lastFocus?.isConnected ? lastFocus : launch).focus();
  });
  window.addEventListener("pagehide", () => activePronunciation?.stop());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) activePronunciation?.stop();
  });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right)
        dialog.close();
    }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  input.addEventListener("input", () => {
    if (
      automaticContextFor &&
      input.value.trim().toLowerCase() !== automaticContextFor
    ) {
      setContext("");
      automaticContextFor = "";
    }
    form.querySelector("[type=submit]").textContent =
      lookupKind(input.value).kind === "word" ? "Look up" : "Translate";
    hint.textContent =
      lookupKind(input.value).kind === "word"
        ? "Tra từ · Anh–Anh + Anh–Việt"
        : "Dịch cụm / câu · Anh → Việt";
  });
  document.addEventListener("selectionchange", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const selection = getSelection();
      if (!selection || selection.isCollapsed) {
        if (
          action.matches(":active") ||
          launch.matches(":active") ||
          dialog.open
        )
          return;
        selected = "";
        selectedContext = "";
        action.hidden = true;
        launch.textContent = "Tra từ / Dịch";
        return;
      }
      const anchor = selection.anchorNode?.parentElement;
      if (
        !anchor?.closest("#reading-content") ||
        anchor.closest("button,input,textarea,dialog")
      )
        return;
      selected = selection.toString().trim().replace(/\s+/g, " ");
      if (!selected || selected.length > 500) {
        selected = "";
        action.hidden = true;
        return;
      }
      const kind = lookupKind(selected).kind;
      selectedContext = kind === "word" ? selectionSentence(selection) : "";
      launch.textContent =
        kind === "word" ? "Tra từ đã chọn" : "Dịch đoạn đã chọn";
      action.hidden = false;
      action.textContent = kind === "word" ? "Look up" : "Translate";
      if (matchMedia("(pointer:fine) and (min-width:701px)").matches) {
        const box = selection.getRangeAt(0).getBoundingClientRect();
        action.hidden = false;
        action.textContent = kind === "word" ? "Tra từ" : "Dịch";
        action.style.left =
          Math.max(8, Math.min(innerWidth - 110, box.left)) + "px";
        action.style.top =
          Math.max(8, Math.min(innerHeight - 50, box.bottom + 8)) + "px";
      }
    }, 180);
  });
  document.addEventListener(
    "scroll",
    () => {
      action.hidden = true;
    },
    true,
  );
  async function run(raw) {
    const query = lookupKind(raw);
    input.value = query.text;
    if (!query.text) {
      input.focus();
      return;
    }
    controller?.abort();
    activePronunciation?.stop();
    const runId = ++sequence;
    result.removeAttribute("aria-busy");
    const bytes = new TextEncoder().encode(query.text).length;
    if (bytes > 500 || /[\r\n]{2}/.test(query.text)) {
      result.replaceChildren(
        el(
          "p",
          "Đoạn này hơi dài. Chọn một từ, cụm hoặc câu ngắn để tra nhé.",
          "error",
        ),
      );
      return;
    }
    document.dispatchEvent(
      new CustomEvent("reader:lookup", {
        detail: {
          text: query.text,
          context:
            query.kind === "word"
              ? sentenceInput.value.trim().replace(/\s+/g, " ").slice(0, 700)
              : "",
          definition: findLocalEntry(query.text)?.senses?.[0]?.definition || "",
        },
      }),
    );
    controller = new AbortController();
    const signal = controller.signal;
    const timeout = setTimeout(
      () => controller?.signal === signal && controller.abort(),
      10000,
    );
    form.querySelector("[type=submit]").textContent =
      query.kind === "word" ? "Look up" : "Translate";
    hint.textContent =
      query.kind === "word"
        ? "Tra từ · Anh–Anh + Anh–Việt"
        : "Dịch cụm / câu · Anh → Việt";
    result.replaceChildren();
    result.setAttribute("aria-busy", "true");
    const title = el("h3", query.text);
    result.append(title);
    activePronunciation = pronunciation(query.text);
    const currentPronunciation = activePronunciation;
    result.append(currentPronunciation.element);
    const en = el("section");
    const vi = el("section");
    if (query.kind === "word") {
      en.append(el("h4", "English"), el("p", "Đang tra nghĩa…", "muted"));
      result.append(en);
    }
    vi.append(
      el(
        "h4",
        query.kind === "word" ? "Nghĩa tiếng Việt" : "Bản dịch tiếng Việt",
      ),
      el("p", "Đang dịch…", "muted"),
    );
    result.append(vi);
    const fallback = el("nav", undefined, "dictionary-links");
    fallback.setAttribute("aria-label", "Tra cứu tại nguồn khác");
    if (query.kind === "word") {
      fallback.append(
        link(
          "Oxford ↗",
          "https://www.oxfordlearnersdictionaries.com/search/english/?q=" +
            encodeURIComponent(query.text),
        ),
      );
      fallback.append(
        link(
          "Cambridge Anh–Việt ↗",
          "https://dictionary.cambridge.org/dictionary/english-vietnamese/" +
            encodeURIComponent(query.text.toLowerCase()),
        ),
      );
    }
    fallback.append(
      link(
        "Google Translate ↗",
        "https://translate.google.com/?sl=en&tl=vi&text=" +
          encodeURIComponent(query.text) +
          "&op=translate",
      ),
    );
    result.append(fallback);
    const isCurrent = () => runId === sequence && dialog.open;
    const failure = (host, error) => {
      if (isCurrent())
        host.replaceChildren(
          el(
            "p",
            error.name === "AbortError"
              ? "Dịch vụ phản hồi chậm. Thử lại hoặc mở link tra cứu bên dưới."
              : error.message,
            "error",
          ),
        );
    };
    const tasks = [];
    const localEnglish =
      query.kind === "word" ? findLocalEntry(query.text) : null;
    // Share one dictionary request between English and Vietnamese rendering.
    // Loaded WordNet entries remain visible even if both external providers fail.
    const remoteDictionary =
      query.kind === "word"
        ? fetchDictionary(query.text, signal).then(
            (entries) => {
              rememberContext(query.text, entries);
              return { entries };
            },
            (error) => ({ error }),
          )
        : null;
    if (localEnglish) {
      en.replaceChildren(el("h4", "English"));
      for (const sense of localEnglish.senses) {
        en.append(
          el("p", sense.pos, "dictionary-pos"),
          el("p", sense.definition),
        );
        if (sense.example) en.append(contextExample(sense.example, query.text));
      }
      const attribution = el("p", undefined, "dictionary-source small muted");
      attribution.append(
        link("WordNet 3.1", "https://wordnet.princeton.edu/"),
        " · ",
        link("License", "/assets/learning/wordlist/LICENSE.txt"),
      );
      en.append(attribution);
    }
    if (query.kind === "word")
      tasks.push(
        (async () => {
          try {
            const response = await remoteDictionary;
            if (response.error) throw response.error;
            const data = response.entries;
            if (!isCurrent()) return;
            if (!Array.isArray(data) || !data.length)
              throw Error("Chưa tìm thấy nghĩa phù hợp.");
            // Keep the local meaning/example pair if the remote response would
            // replace it with definitions alone. Examples must retain their sense.
            const hasRemoteExample = data
              .slice(0, 2)
              .some((entry) =>
                (entry.meanings || [])
                  .slice(0, 3)
                  .some((meaning) =>
                    (meaning.definitions || [])
                      .slice(0, 3)
                      .some((sense) => sense.example),
                  ),
              );
            if (
              localEnglish?.senses.some((sense) => sense.example) &&
              !hasRemoteExample
            )
              return;
            en.replaceChildren(el("h4", "English"));
            const cited = new Set();
            for (const entry of data.slice(0, 2)) {
              const phonetic =
                entry.phonetic || entry.phonetics?.find((p) => p.text)?.text;
              if (phonetic) en.append(el("p", phonetic, "phonetic"));
              for (const meaning of (entry.meanings || []).slice(0, 3)) {
                en.append(el("p", meaning.partOfSpeech, "dictionary-pos"));
                const list = el("ol");
                for (const d of (meaning.definitions || []).slice(0, 3)) {
                  const item = el("li", d.definition);
                  if (d.example)
                    item.append(
                      contextExample(d.example, query.text, entry.forms),
                    );
                  list.append(item);
                }
                en.append(list);
              }
              const url = entry.sourceUrls?.map(safeURL).find(Boolean);
              const citationKey = [
                url,
                entry.license?.name,
                entry.provider,
              ].join("|");
              if (cited.has(citationKey)) continue;
              cited.add(citationKey);
              const attribution = el(
                "p",
                undefined,
                "dictionary-source small muted",
              );
              attribution.append(
                url
                  ? link("Nguồn mục từ", url)
                  : link("Free Dictionary API", "https://dictionaryapi.dev/"),
              );
              if (entry.license?.name) {
                attribution.append(" · ");
                const license = safeURL(entry.license.url);
                attribution.append(
                  license
                    ? link(entry.license.name, license)
                    : document.createTextNode(entry.license.name),
                );
              }
              if (entry.provider) {
                attribution.append(
                  " · ",
                  link(entry.provider, entry.providerUrl),
                );
              }
              en.append(attribution);
            }
          } catch (error) {
            if (!localEnglish) failure(en, error);
          }
        })(),
      );
    tasks.push(
      (async () => {
        try {
          const local =
            query.kind === "word"
              ? vocabulary.find(
                  (v) => v.term.toLowerCase() === query.text.toLowerCase(),
                )
              : null;
          if (local) {
            if (isCurrent())
              vi.replaceChildren(
                el("h4", "Nghĩa tiếng Việt"),
                el("p", local.meaning),
                contextExample(local.example, query.text),
                el(
                  "p",
                  "Từ bộ note English Foundations; nghĩa theo ngữ cảnh.",
                  "dictionary-source small muted",
                ),
              );
            return;
          }
          if (query.kind === "word") {
            const response = await remoteDictionary;
            if (!isCurrent()) return;
            const translations = vietnameseSenses(response.entries);
            if (translations.length) {
              vi.replaceChildren(el("h4", "Vietnamese · Wiktionary"));
              for (const sense of translations) {
                vi.append(
                  el("p", sense.meaning),
                  el("p", sense.definition, "dictionary-example"),
                );
              }
              const attribution = el(
                "p",
                undefined,
                "dictionary-source small muted",
              );
              const source = safeURL(response.entries[0]?.sourceUrls?.[0]);
              attribution.append(
                link("FreeDictionaryAPI.com", "https://freedictionaryapi.com/"),
                " · ",
                link("Wiktionary", source || "https://en.wiktionary.org/"),
                " · ",
                link(
                  "CC BY-SA 4.0",
                  "https://creativecommons.org/licenses/by-sa/4.0/",
                ),
              );
              vi.append(attribution);
              return;
            }
          }
          const data = await json(
            "https://api.mymemory.translated.net/get?" +
              new URLSearchParams({ q: query.text, langpair: "en|vi" }),
            signal,
          );
          if (!isCurrent()) return;
          const translated = data.responseData?.translatedText;
          if (!translated)
            throw Error("Chưa có bản dịch. Thử lại hoặc mở Google Translate.");
          vi.replaceChildren(
            el(
              "h4",
              query.kind === "word"
                ? "Nghĩa tiếng Việt · tham khảo"
                : "Bản dịch tiếng Việt",
            ),
            el("p", decode(translated)),
            el(
              "p",
              "MyMemory · bản dịch tham khảo, cần xét ngữ cảnh.",
              "dictionary-source small muted",
            ),
          );
        } catch (error) {
          failure(vi, error);
        }
      })(),
    );
    await Promise.allSettled(tasks);
    clearTimeout(timeout);
    if (isCurrent()) result.removeAttribute("aria-busy");
  }
  return { open };
}
