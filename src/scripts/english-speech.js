// Shared device voice. No recording endpoint, key, or TTS API request.
let active,
  utterance,
  timer,
  revision = 0;
const synth = globalThis.speechSynthesis;
export function stopSpeaking() {
  revision++;
  clearTimeout(timer);
  active?.setAttribute("aria-pressed", "false");
  active = utterance = undefined;
  synth?.cancel();
}
export function speakFromButton(button) {
  if (active === button) {
    stopSpeaking();
    return;
  }
  stopSpeaking();
  const text = button.dataset.speak?.trim();
  if (!text) return;
  const current = revision;
  const fail = () => {
    stopSpeaking();
    if (!button.nextElementSibling?.matches("[data-voice-error]")) {
      const hint = document.createElement("span");
      hint.dataset.voiceError = "";
      hint.className = "ef-voice-error";
      hint.setAttribute("role", "status");
      hint.textContent = "Enable an English device voice to listen.";
      button.after(hint);
    }
  };
  if (!synth || typeof SpeechSynthesisUtterance !== "function") {
    fail();
    return;
  }
  button.parentElement?.querySelector("[data-voice-error]")?.remove();
  const speech = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices().filter((v) => /^en(?:[-_]|$)/i.test(v.lang));
  const voice =
    voices.find((v) => v.localService && /^en-US$/i.test(v.lang)) ||
    voices.find((v) => v.localService) ||
    voices[0];
  if (voice) speech.voice = voice;
  speech.lang = voice?.lang || "en-US";
  speech.rate = 0.9;
  active = button;
  utterance = speech;
  button.setAttribute("aria-pressed", "true");
  speech.onstart = () => {
    if (current === revision) clearTimeout(timer);
  };
  speech.onend = () => {
    if (current === revision) stopSpeaking();
  };
  speech.onerror = () => {
    if (current === revision) fail();
  };
  timer = setTimeout(() => {
    if (current === revision) fail();
  }, 8000);
  try {
    synth.resume();
    synth.speak(speech);
  } catch {
    fail();
  }
}
if (typeof document !== "undefined") {
  synth?.getVoices();
  document.addEventListener("click", (event) => {
    const button =
      event.target instanceof Element
        ? event.target.closest("button[data-speak]")
        : null;
    if (button) speakFromButton(button);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopSpeaking();
  });
  window.addEventListener("pagehide", stopSpeaking);
}
