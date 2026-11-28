import { createLearningService, handleLearningRequest } from "./service.mjs";
import { LearningError } from "./model.mjs";

export class LearningStore {
  constructor(state, env) {
    this.state = state;
    this.learn = createLearningService({
      apiKey: env.GEMINI_API_KEY,
      model: env.LEARNING_MODEL,
      read: (key) => state.storage.get("profile:" + key),
      write: (key, value) => state.storage.put("profile:" + key, value),
      reserve: () =>
        state.storage.transaction(async (storage) => {
          const iso = new Date().toISOString();
          const minute = iso.slice(0, 16),
            day = iso.slice(0, 10);
          let budget = (await storage.get("budget")) || {};
          budget = {
            minute,
            day,
            minuteCount: budget.minute === minute ? budget.minuteCount : 0,
            dayCount: budget.day === day ? budget.dayCount : 0,
          };
          if (
            budget.minuteCount >= Number(env.MAX_RPM || 10) ||
            budget.dayCount >= Number(env.MAX_DAILY || 1000)
          )
            throw new LearningError("quota_exceeded", 429);
          budget.minuteCount++;
          budget.dayCount++;
          await storage.put("budget", budget);
        }),
    });
  }
  async fetch(request) {
    try {
      return Response.json(await this.learn(await request.json()));
    } catch (error) {
      return Response.json(
        {
          error:
            error instanceof LearningError ? error.code : "service_unavailable",
        },
        { status: error instanceof LearningError ? error.status : 503 },
      );
    }
  }
}

export default {
  async fetch(request, env) {
    const origins = (env.ALLOWED_ORIGINS || "https://theanh-ktmt.github.io")
      .split(",")
      .map((value) => value.trim());
    return handleLearningRequest(request, {
      origins,
      configured:
        !!env.GEMINI_API_KEY && !!env.LEARNING_STORE && !!env.IP_LIMITER,
      learn: async (input) => {
        const { success } = await env.IP_LIMITER.limit({
          key: request.headers.get("CF-Connecting-IP") || "unknown",
        });
        if (!success) throw new LearningError("quota_exceeded", 429);
        const stub = env.LEARNING_STORE.get(
          env.LEARNING_STORE.idFromName("learning-v1"),
        );
        const response = await stub.fetch("https://internal/v1/learn", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = await response.json();
        if (!response.ok) throw new LearningError(data.error, response.status);
        return data;
      },
    });
  },
};
