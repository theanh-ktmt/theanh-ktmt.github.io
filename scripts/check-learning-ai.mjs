import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  normalizeInput,
  validateProfile,
  inputKey,
  generateProfile,
  LearningError,
} from "../server/learning-ai/model.mjs";
import {
  createLearningService,
  createMemoryBudget,
  handleLearningRequest,
} from "../server/learning-ai/service.mjs";
const manifest = JSON.parse(
  await readFile(
    new URL("../src/data/learning-ai-manifest.json", import.meta.url),
    "utf8",
  ),
);
let checked = 0;
for (const [word, path] of Object.entries(manifest.entries)) {
  assert.match(path, /^\/assets\/learning\/ai\/[a-z'-]+-[a-f0-9]{12}\.json$/);
  const profile = JSON.parse(
    await readFile(new URL("../public" + path, import.meta.url), "utf8"),
  );
  assert.equal(profile.text, word);
  assert.equal(profile.provenance.kind, "ai");
  assert.equal(
    profile.context,
    "",
    "Private runtime sentence context must not enter the public note cache",
  );
  validateProfile(profile, normalizeInput({ text: word }));
  assert.equal(profile.examples.length, 2);
  checked++;
}
const input = normalizeInput({
  text: "BANK",
  context: "They sat on the bank of the river.",
});
assert.equal(input.text, "bank");
assert.notEqual(
  await inputKey(input),
  await inputKey(normalizeInput({ text: "bank" })),
);
assert.throws(() => normalizeInput({ text: "" }), LearningError);
assert.throws(() => normalizeInput({ text: "x".repeat(501) }), LearningError);
const sample = {
  mode: "word",
  meaningVi: "bờ sông",
  definition: "the land beside a river",
  partOfSpeech: "noun",
  explanation: "Chỉ phần đất ven sông.",
  usageNote: "on the bank of a river",
  contextMeaningVi: "bờ sông",
  contextTranslation: "Họ ngồi trên bờ sông.",
  contextExplanation: "River cho biết nghĩa địa hình.",
  examples: [
    {
      sentence: "We walked along the bank.",
      translation: "Chúng tôi đi dọc bờ sông.",
      focus: "bank",
    },
    {
      sentence: "The bank was muddy.",
      translation: "Bờ sông đầy bùn.",
      focus: "bank",
    },
  ],
  collocations: [{ phrase: "river bank", meaningVi: "bờ sông" }],
};
let calls = 0;
const fetcher = async (url, options) => {
  calls++;
  assert.ok(options.headers["x-goog-api-key"]);
  assert.ok(
    JSON.parse(options.body).generationConfig.thinkingConfig.thinkingLevel ===
      "minimal",
  );
  return Response.json({
    candidates: [
      {
        finishReason: "STOP",
        content: { parts: [{ text: JSON.stringify(sample) }] },
      },
    ],
  });
};
const profile = await generateProfile(input, { apiKey: "test-key", fetcher });
assert.equal(profile.contextMeaningVi, "bờ sông");
assert.throws(() => validateProfile({ ...sample, examples: [] }, input));
assert.throws(() =>
  validateProfile({ ...sample, contextMeaningVi: "" }, input),
);
const cache = new Map();
const service = createLearningService({
  apiKey: "test-key",
  fetcher,
  read: async (key) => cache.get(key),
  write: async (key, value) => cache.set(key, value),
  reserve: createMemoryBudget({ rpm: 3, daily: 3 }),
});
calls = 0;
await Promise.all([service(input), service(input)]);
assert.equal(calls, 1, "Concurrent repeated lookups share one model call");
await service(input);
assert.equal(calls, 1, "Saved note avoids another model call");
const origins = ["http://localhost:4322"];
const request = (body, origin = origins[0]) =>
  new Request("http://test/v1/learn", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
assert.equal(
  (await handleLearningRequest(request(input), { origins, learn: service }))
    .status,
  200,
);
assert.equal(
  (
    await handleLearningRequest(request(input, "https://other.test"), {
      origins,
      learn: service,
    })
  ).status,
  403,
);
assert.equal(
  (
    await handleLearningRequest(request({ text: "" }), {
      origins,
      learn: service,
    })
  ).status,
  400,
);
assert.equal(
  (
    await handleLearningRequest(request(input), {
      origins,
      learn: service,
      configured: false,
    })
  ).status,
  503,
);
const failed = await handleLearningRequest(request(input), {
  origins,
  learn: async () => {
    throw Error("private-secret-must-not-leak");
  },
});
assert.equal(failed.status, 503);
assert.ok(!(await failed.text()).includes("private-secret"));
const budget = createMemoryBudget({ rpm: 1, daily: 1 });
await budget();
await assert.rejects(budget(), (error) => error.status === 429);
console.log(
  `PASS ${checked} generated learning notes; schema, context-specific cache keys, minimized reasoning, deduplication, persistent cache, CORS, input limits, quotas and sanitized errors.`,
);
