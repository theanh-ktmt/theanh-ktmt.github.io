import { mountDictionary } from "./reader-dictionary.mjs";
import vocabulary from "../data/reader-vocabulary.json";
import { mountLearningAI } from "./learning-ai-ui.js";
import { hasSavedNote } from "./learning-ai-client.js";
mountLearningAI();
mountDictionary({ vocabulary });
// Shareable previews are limited to existing saved notes; URL parameters
// cannot trigger arbitrary model generation on a visitor's behalf.
const previewWord = new URL(location.href).searchParams.get("lookup");
if (previewWord && hasSavedNote(previewWord)) {
  document.querySelector("#dictionary-launch").click();
  document.querySelector("#dictionary-input").value = previewWord;
  document.querySelector("#dictionary-form").requestSubmit();
}
