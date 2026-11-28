import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { server } from "./serve.mjs";
import { lookupKind } from "./dictionary.mjs";
const data = JSON.parse(
  await readFile(new URL("data.json", import.meta.url), "utf8"),
);
assert.equal(
  new Set(data.questions.map((q) => q.id)).size,
  data.questions.length,
);
for (const q of data.questions) {
  assert.ok(q.prompt && q.answer && q.why);
  assert.ok(data.articles.some((a) => a.id === q.article));
}
for (const a of data.articles)
  for (const n of a.notes) {
    assert.equal(data.questions.filter((q) => q.section === n.id).length, 2);
    assert.notEqual(n.wrong, n.fix);
  }
for (const v of data.vocabulary)
  assert.ok(v.term && v.pos && v.meaning && v.example);
assert.equal(lookupKind("“reliable”").kind, "word");
assert.equal(lookupKind("look after").kind, "translation");
assert.equal(lookupKind("I have been studying.").kind, "translation");
assert.equal(lookupKind("don't").kind, "word");
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const output = new URL("../../.audit/english-foundations/", import.meta.url);
await mkdir(output, { recursive: true });
const errors = [];
let external = 0;
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1000 },
    colorScheme: "dark",
  });
  await context.route("https://api.dictionaryapi.dev/**", async (route) => {
    external++;
    const word = decodeURIComponent(
      new URL(route.request().url()).pathname.split("/").pop(),
    );
    if (word === "zzzzmissing")
      return route.fulfill({
        status: 404,
        json: { title: "No Definitions Found" },
      });
    if (word === "slow") await new Promise((r) => setTimeout(r, 400));
    try {
      await route.fulfill({
        json: [
          {
            word,
            phonetic: "/test/",
            meanings: [
              {
                partOfSpeech: "adjective",
                definitions: [
                  {
                    definition:
                      word === "injection"
                        ? '<img src=x onerror="alert(1)">'
                        : "able to recover after difficulties",
                    example: "A resilient learner keeps practising.",
                  },
                ],
              },
            ],
            sourceUrls: ["https://en.wiktionary.org/wiki/" + word],
            license: {
              name: "CC BY-SA 3.0",
              url: "https://creativecommons.org/licenses/by-sa/3.0/",
            },
          },
        ],
      });
    } catch {}
  });
  await context.route(
    "https://api.mymemory.translated.net/**",
    async (route) => {
      external++;
      const q = new URL(route.request().url()).searchParams.get("q");
      if (q === "slow") await new Promise((r) => setTimeout(r, 400));
      try {
        await route.fulfill({
          json:
            q === "quota"
              ? { responseStatus: 429, quotaFinished: true }
              : {
                  responseStatus: 200,
                  responseData: {
                    translatedText:
                      q === "injection"
                        ? "&lt;img src=x onerror=alert(1)&gt;"
                        : q === "I have been studying."
                          ? "Tôi đã và đang học."
                          : "kiên cường",
                  },
                },
        });
      } catch {}
    },
  );
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base);
  await page.locator(".note").first().waitFor();
  assert.equal(external, 0, "No dictionary calls before explicit lookup.");
  await page.getByRole("button", { name: "Ôn tập Q&A", exact: true }).click();
  await page
    .getByRole("button", { name: "Bắt đầu lượt ôn ngẫu nhiên" })
    .click();
  const prompts = [];
  for (let i = 0; i < 10; i++) {
    prompts.push(await page.locator("#session h2").innerText());
    assert.ok(await page.locator("#next-question").isDisabled());
    await page.locator("#your-answer").fill("Câu trả lời thử");
    await page.locator("#reveal").click();
    assert.equal(
      await page.locator("#your-answer").inputValue(),
      "Câu trả lời thử",
    );
    await page.locator(`[data-session-grade="${i % 2 === 0}"]`).click();
    await page.locator("#next-question").click();
  }
  assert.equal(new Set(prompts).size, 10, "No repeated prompt in the session.");
  assert.match(
    await page.locator("#session").innerText(),
    /nhớ được 5, cần ôn 5/,
  );
  await page.reload();
  await page.locator(".note").first().waitFor();
  await page.getByRole("button", { name: "Ôn tập Q&A", exact: true }).click();
  assert.match(await page.locator(".score").innerText(), /10\//);
  await page.locator("#review-pool").selectOption("wrong");
  await page.locator("#start-review").click();
  assert.match(await page.locator("#session .eyebrow").innerText(), /1\/5/);
  await page.getByRole("button", { name: "Đọc note", exact: true }).click();
  await page.locator("[data-practice]").first().click();
  assert.match(await page.locator("#session .eyebrow").innerText(), /1\/2/);
  await page.locator("#dictionary-launch").click();
  await page.locator("#dictionary-input").fill("resilient");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText("able to recover after difficulties", { exact: false })
    .waitFor();
  await page
    .locator("#dictionary-result")
    .getByText("kiên cường", { exact: true })
    .waitFor();
  const calls = external;
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page.waitForTimeout(100);
  assert.equal(external, calls, "Repeated successful query is cached.");
  await page.locator("#dictionary-input").fill("I have been studying.");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText("Tôi đã và đang học.", { exact: true })
    .waitFor();
  assert.match(await page.locator("#dictionary-mode").innerText(), /Dịch cụm/);
  await page.locator("#dictionary-input").fill("injection");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText('<img src=x onerror="alert(1)">', { exact: false })
    .waitFor();
  assert.equal(
    await page.locator("#dictionary-result img").count(),
    0,
    "Remote HTML stays text.",
  );
  await page.locator("#dictionary-input").fill("zzzzmissing");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText(/Chưa tìm thấy từ này/)
    .waitFor();
  assert.equal(
    await page
      .locator("#dictionary-result")
      .getByRole("link", { name: "Oxford ↗" })
      .count(),
    1,
  );
  await page.locator("#dictionary-input").fill("quota");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText(/hết lượt miễn phí/)
    .waitFor();
  await page.locator("#dictionary-input").fill("slow");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page.locator("#dictionary-input").fill("quick");
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page.waitForTimeout(600);
  assert.equal(
    await page.locator("#dictionary-result h3").innerText(),
    "quick",
  );
  const beforeLong = external;
  await page.locator("#dictionary-input").fill("word ".repeat(150));
  await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
  await page
    .locator("#dictionary-result")
    .getByText(/Đoạn này hơi dài/)
    .waitFor();
  assert.equal(external, beforeLong, "Oversize text never goes to the API.");
  await page.locator("#dictionary-close").click();
  for (const width of [375, 768, 1280])
    for (const theme of ["dark", "light"]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(
        (theme) => (document.documentElement.dataset.theme = theme),
        theme,
      );
      await page.getByRole("button", { name: "Đọc note", exact: true }).click();
      await page.locator('[data-article="03"]').click();
      await page.locator(".note").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
      );
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        axe.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        [],
        `Accessibility ${width}/${theme}`,
      );
      await page.screenshot({
        path: new URL(`notes-${width}-${theme}.png`, output).pathname.replace(
          /^\/([A-Za-z]:)/,
          "$1",
        ),
      });
      await page.locator("#dictionary-launch").click();
      await page.locator("#dictionary-input").fill("resilient");
      await page.locator("#dictionary-form").evaluate((f) => f.requestSubmit());
      await page
        .locator("#dictionary-result")
        .getByText("kiên cường", { exact: true })
        .waitFor();
      const bounds = await page.locator("#dictionary").boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width + 1);
      const dialogAxe = await new AxeBuilder({ page })
        .include("#dictionary")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      assert.deepEqual(
        dialogAxe.violations.map((v) => v.id),
        [],
      );
      await page.screenshot({
        path: new URL(
          `dictionary-${width}-${theme}.png`,
          output,
        ).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
      });
      await page.keyboard.press("Escape");
      assert.equal(
        await page.locator("#dictionary").evaluate((d) => d.open),
        false,
      );
    }
  assert.deepEqual(errors, []);
  await context.close();
  console.log(
    "PASS: content integrity; unique random review; grading and persistence; per-section practice; word/phrase routing; EN/VI results; cache; quota/404/errors; stale request cancellation; HTML escaping; 375/768/1280 both themes; axe WCAG AA.",
  );
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
