import {
  DEFAULT_MODEL,
  FALLBACK_MODEL,
  LearningError,
  normalizeInput,
  inputKey,
  generateProfile,
} from "./model.mjs";
export function createLearningService({
  read,
  write,
  reserve,
  apiKey,
  model = DEFAULT_MODEL,
  fallbackModel = FALLBACK_MODEL,
  fetcher = fetch,
}) {
  const pending = new Map();
  return async function learn(raw) {
    const input = normalizeInput(raw);
    const key = await inputKey(input);
    const saved = await read(key);
    if (saved) return { profile: saved, cached: true };
    if (pending.has(key)) return pending.get(key);
    const work = (async () => {
      await reserve();
      let profile;
      try {
        profile = await generateProfile(input, { apiKey, model, fetcher });
      } catch (error) {
        if (
          ![
            "invalid_model_output",
            "incomplete_model_output",
            "upstream_unavailable",
          ].includes(error.code) ||
          !fallbackModel ||
          model === fallbackModel
        )
          throw error;
        // A fallback is a separate billed/quota request, so reserve it too.
        await reserve();
        profile = await generateProfile(input, {
          apiKey,
          model: fallbackModel,
          fetcher,
        });
      }
      await write(key, profile);
      return { profile, cached: false };
    })().finally(() => pending.delete(key));
    pending.set(key, work);
    return work;
  };
}
export function createMemoryBudget({ rpm = 10, daily = 1000 } = {}) {
  let minute = "",
    day = "",
    minuteCount = 0,
    dayCount = 0;
  return async () => {
    const now = new Date(),
      nextMinute = now.toISOString().slice(0, 16),
      nextDay = now.toISOString().slice(0, 10);
    if (minute !== nextMinute) {
      minute = nextMinute;
      minuteCount = 0;
    }
    if (day !== nextDay) {
      day = nextDay;
      dayCount = 0;
    }
    if (minuteCount >= rpm || dayCount >= daily)
      throw new LearningError("quota_exceeded", 429);
    minuteCount++;
    dayCount++;
  };
}
export async function handleLearningRequest(
  request,
  { learn, origins, configured = true } = {},
) {
  const origin = request.headers.get("Origin");
  const allowed = origins.includes(origin);
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    Vary: "Origin",
    ...(allowed
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        }
      : {}),
  };
  const json = (value, status = 200) =>
    new Response(JSON.stringify(value), { status, headers });
  const path = new URL(request.url).pathname;
  if (path === "/health" && request.method === "GET")
    return json({ ok: true, configured });
  if (!allowed) return json({ error: "origin_not_allowed" }, 403);
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers });
  if (path !== "/v1/learn") return json({ error: "not_found" }, 404);
  if (request.method !== "POST")
    return json({ error: "method_not_allowed" }, 405);
  if (!request.headers.get("Content-Type")?.includes("application/json"))
    return json({ error: "invalid_content_type" }, 415);
  if (!configured) return json({ error: "not_configured" }, 503);
  try {
    const reader = request.body?.getReader();
    let size = 0;
    const chunks = [];
    if (!reader) return json({ error: "invalid_input" }, 400);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 6000) {
        await reader.cancel();
        return json({ error: "input_too_large" }, 413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    let input;
    try {
      input = JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return json({ error: "invalid_json" }, 400);
    }
    return json(await learn(input));
  } catch (error) {
    return json(
      {
        error:
          error instanceof LearningError ? error.code : "service_unavailable",
      },
      error instanceof LearningError ? error.status : 503,
    );
  }
}
