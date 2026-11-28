import { readFile } from "node:fs/promises";
export async function readLearningKey(file) {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY.trim();
  if (!file) return "";
  const bytes = await readFile(file);
  let value = bytes
    .toString(bytes[0] === 255 && bytes[1] === 254 ? "utf16le" : "utf8")
    .replace(/^\uFEFF/, "")
    .trim();
  try {
    const data = JSON.parse(value);
    value =
      typeof data === "string"
        ? data
        : data.GEMINI_API_KEY ||
          data.GOOGLE_API_KEY ||
          data.apiKey ||
          data.key ||
          "";
  } catch {
    value = value
      .replace(/^(?:GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*[:=]\s*/i, "")
      .trim()
      .replace(/^['"]|['"]$/g, "");
  }
  if (!value || /\s/.test(value))
    throw new Error("Invalid key file format; credential contents omitted.");
  return value;
}
