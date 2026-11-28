import {
  aiIsConfigured,
  hasSavedNote,
  loadLearningNote,
} from "./learning-ai-client.js";
import { renderLearningNote } from "./learning-ai-renderer.js";
import { fetchDictionary } from "./reader-dictionary-api.js";

export function mountLearningAI() {
  const panel = document.querySelector("#dictionary-ai");
  const dictionary = document.querySelector("#dictionary-result");
  const controls = document.querySelector("[data-learning-views]");
  const buttons = [...controls.querySelectorAll("[data-learning-view]")];
  let current,
    controller,
    pronunciationController,
    profile,
    loading,
    phonetic = "",
    view = "dictionary",
    preferredView,
    revision = 0;
  function switchView(next) {
    view = next;
    dictionary.hidden = next !== "dictionary";
    panel.hidden = next !== "ai";
    buttons.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.learningView === next),
      ),
    );
  }
  async function showNote(generate) {
    if (!current || loading || profile) return;
    const run = revision;
    const input = { ...current };
    controller = new AbortController();
    loading = true;
    const status = document.createElement("p");
    status.className = "learning-note-status";
    status.textContent = "Đang chuẩn bị ghi chú học tập…";
    panel.replaceChildren(status);
    panel.setAttribute("aria-busy", "true");
    try {
      const note = await loadLearningNote(input, {
        signal: controller.signal,
        generate,
      });
      if (run !== revision) return;
      if (!note) {
        panel.replaceChildren();
        return;
      }
      profile = note;
      panel.replaceChildren(renderLearningNote(note, { phonetic }));
    } catch (error) {
      if (run !== revision || controller.signal.aborted) return;
      status.textContent = error.message;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Try again";
      retry.addEventListener("click", () => showNote(true));
      panel.append(retry);
    } finally {
      if (run === revision) {
        loading = false;
        panel.removeAttribute("aria-busy");
      }
    }
  }
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      preferredView = button.dataset.learningView;
      switchView(button.dataset.learningView);
      if (view === "ai") showNote(true);
    }),
  );
  document.addEventListener("reader:lookup", (event) => {
    controller?.abort();
    pronunciationController?.abort();
    revision++;
    current = event.detail;
    profile = null;
    loading = false;
    phonetic = "";
    panel.replaceChildren();
    panel.removeAttribute("aria-busy");
    controls.hidden =
      !aiIsConfigured() && (!hasSavedNote(current.text) || !!current.context);
    switchView(controls.hidden ? "dictionary" : preferredView || "ai");
    if (!controls.hidden && /^[a-z]+(?:['’-][a-z]+)*$/i.test(current.text)) {
      const run = revision;
      pronunciationController = new AbortController();
      // Shares the ordinary dictionary request, never starts a second provider lookup.
      fetchDictionary(current.text, pronunciationController.signal)
        .then((entries) => {
          if (run !== revision) return;
          phonetic = entries.find((entry) => entry.phonetic)?.phonetic || "";
          const ipa = panel.querySelector("[data-learning-phonetic]");
          if (ipa) {
            ipa.textContent = phonetic;
            ipa.hidden = !phonetic;
          }
        })
        .catch(() => {});
    }
    if (
      !controls.hidden &&
      (view === "ai" || (hasSavedNote(current.text) && !current.context))
    )
      showNote(view === "ai");
  });
  document.querySelector("#dictionary").addEventListener("close", () => {
    controller?.abort();
    pronunciationController?.abort();
    revision++;
    loading = false;
  });
}
