import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import {
  createLearningService,
  createMemoryBudget,
  handleLearningRequest,
} from "../server/learning-ai/service.mjs";
import { readLearningKey } from "./lib/learning-key.mjs";
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? undefined : process.argv[i + 1];
};
const apiKey = await readLearningKey(
  arg("--key-file") || process.env.GEMINI_KEY_FILE,
);
const root = new URL("../.learning-cache/", import.meta.url);
await mkdir(root, { recursive: true });
const learn = createLearningService({
  apiKey,
  model: process.env.LEARNING_MODEL,
  read: async (key) => {
    try {
      return JSON.parse(await readFile(new URL(key + ".json", root), "utf8"));
    } catch {
      return null;
    }
  },
  write: (key, value) =>
    writeFile(new URL(key + ".json", root), JSON.stringify(value)),
  reserve: createMemoryBudget(),
});
const port = Number(arg("--port") || 8787);
const origins = [
  "http://localhost:4321",
  "http://127.0.0.1:4321",
  "http://localhost:4322",
  "http://127.0.0.1:4322",
];
createServer(async (incoming, outgoing) => {
  try {
    const headers = new Headers();
    for (const [key, value] of Object.entries(incoming.headers))
      if (value)
        headers.set(key, Array.isArray(value) ? value.join(",") : value);
    const request = new Request(`http://127.0.0.1:${port}${incoming.url}`, {
      method: incoming.method,
      headers,
      ...(!["GET", "HEAD"].includes(incoming.method)
        ? { body: incoming, duplex: "half" }
        : {}),
    });
    const response = await handleLearningRequest(request, {
      learn,
      origins,
      configured: !!apiKey,
    });
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    outgoing.writeHead(500, { "Content-Type": "application/json" });
    outgoing.end('{"error":"service_unavailable"}');
  }
}).listen(port, "127.0.0.1", () =>
  console.log(
    `Learning API ready at http://127.0.0.1:${port}; key configured: ${!!apiKey}`,
  ),
);
