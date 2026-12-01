import { mkdir, writeFile, readFile } from "node:fs/promises";
import { curriculum, lessonUrl } from "./curriculum.mjs";
import { gradeTeaching } from "./grade-teaching-vi.mjs";
import { gradeIntros } from "./grade-intros.mjs";
import { appendixTitles, lessonReview } from "./lesson-review.mjs";
import { topicReference } from "./topic-reference.mjs";
import { buildPractice } from "./grade-practice.mjs";
import { articles } from "./legacy-redirects.mjs";
import { vocabulary } from "./vocabulary.mjs";
import { irregular } from "./irregular-verbs.mjs";
import { WORD_BATCH_SIZE } from "../../src/data/english-vocabulary-settings.js";
import { vietnameseTenses } from "../../src/data/english-tense-vi.ts";
const out = new URL(
  "../../src/content/blog/english-foundations/",
  import.meta.url,
);
await mkdir(out, { recursive: true });
const collection = "/blogs/collections/english-foundations.html";
const wordUrl = "/blogs/english-foundations/99-random-vocabulary.html";
const wideVocabulary = JSON.parse(
  await readFile(
    new URL("../../src/data/english-wide-vocabulary.json", import.meta.url),
    "utf8",
  ),
);
const grades = Array.from({ length: 12 }, (_, i) => i + 1);
function header(title, description, order, extra = {}) {
  const data = {
    title,
    description,
    date: "2026-11-27",
    tags: ["English Foundations"],
    readTime: "Học & luyện tập",
    hero: "/assets/blogs/vllm-intro/hero.svg",
    draft: false,
    series: "English Foundations",
    seriesOrder: order,
    lang: "vi",
    ...extra,
  };
  return (
    "---\n" +
    Object.entries(data)
      .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
      .join("\n") +
    "\n---\n\n"
  );
}
const sourceLinks =
  "- [British Council: English grammar reference](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference)\n- [Cambridge: English Grammar Today](https://dictionary.cambridge.org/grammar/british-grammar/)";
const counters = {};
for (const [i, lesson] of curriculum.entries()) {
  const folder = `grade-${String(lesson.grade).padStart(2, "0")}`;
  await mkdir(new URL(folder + "/", out), { recursive: true });
  counters[lesson.grade] = (counters[lesson.grade] || 0) + 1;
  const units = gradeTeaching[lesson.slug] || [];
  if (!units.length && !lesson.tenses?.length)
    throw Error("No teaching: " + lesson.slug);
  const practice = buildPractice(lesson);
  if (practice.length < 8) throw Error("Too few exercises: " + lesson.slug);
  const intro = gradeIntros[lesson.slug];
  const lines = [
    header(
      `English Foundations: ${lesson.title}`,
      intro.split(". ")[0] + ".",
      i + 1,
      {
        studyGrade: lesson.grade,
        lessonOrder: counters[lesson.grade],
        tags: ["English Foundations"],
      },
    ),
    'import EnglishTopicReference from "../../../../components/EnglishTopicReference.astro";',
    'import EnglishLessonReference from "../../../../components/EnglishLessonReference.astro";',
    'import EnglishPractice from "../../../../components/EnglishPractice.astro";',
    'import EnglishLessonSection from "../../../../components/EnglishLessonSection.astro";',
    'import EnglishLessonVisual from "../../../../components/EnglishLessonVisual.astro";',
    'import EnglishTense from "../../../../components/EnglishTense.astro";',
    'import EnglishTenseMap from "../../../../components/EnglishTenseMap.astro";',
    'import { vietnameseTenses } from "../../../../data/english-tense-vi";',
    "",
    intro,
    "",
    `<p class="ef-lesson-position"><a href="${collection}#grade-${lesson.grade}">Lớp ${lesson.grade}</a> · Bài ${counters[lesson.grade]} · Mỗi lượt ${Math.min(12, practice.length)} câu từ bộ ${practice.length} câu</p>`,
    "",
    "## Khám phá qua ví dụ",
    "",
    `<EnglishLessonVisual slug="${lesson.slug}" tenses={${JSON.stringify(lesson.tenses || [])}} />`,
    "",
  ];
  if (lesson.tenseMap)
    lines.push(
      "## Bản đồ 12 dạng thì",
      "",
      '<EnglishTenseMap lang="vi" />',
      "",
    );
  lines.push("## Mẫu câu và cách dùng", "");
  for (const unit of units)
    lines.push(
      `### ${unit.title}`,
      "",
      `<EnglishLessonSection unit={${JSON.stringify(unit)}} />`,
      "",
    );
  for (const id of lesson.tenses || []) {
    if (!vietnameseTenses[id]) throw Error("No tense " + id);
    lines.push(
      `### ${vietnameseTenses[id].title}`,
      "",
      `<EnglishTense id="${id}" guide={vietnameseTenses[${JSON.stringify(id)}]} lang="vi" />`,
      "",
    );
  }
  const review = lessonReview[lesson.slug];
  if (
    !review?.appendix?.length ||
    !review?.vocabulary?.length ||
    appendixTitles[lesson.slug]?.length !== review.appendix.length
  ) {
    throw Error("Missing lesson reference material: " + lesson.slug);
  }
  lines.push(
    "## Mở rộng và tra cứu",
    "",
    `<EnglishLessonReference slug="${lesson.slug}" />`,
    "",
  );
  if (lesson.slug === "past-simple")
    lines.push(
      "### Tra nhanh V2",
      "",
      '<details id="irregular-verbs">',
      "<summary>36 động từ bất quy tắc thường gặp</summary>",
      "",
      "| Base form | Past (V2) | Nghĩa |",
      "| --- | --- | --- |",
      ...irregular.map(([v, v2, , meaning]) => `| ${v} | ${v2} | ${meaning} |`),
      "",
      "</details>",
      "",
      "Read giữ cách viết nhưng đổi cách đọc: /riːd/ ở hiện tại, /red/ ở quá khứ.",
      "",
    );
  if (lesson.slug !== "a-and-an" && topicReference[lesson.slug])
    lines.push(`<EnglishTopicReference slug="${lesson.slug}" />`, "");
  lines.push(
    "",
    "## Bài tập vận dụng",
    "",
    `<EnglishPractice id="${lesson.slug}" lang="vi" questions={${JSON.stringify(practice)}} />`,
    "",
  );
  if (review?.vocabulary)
    lines.push(
      "## Từ vựng trong bài",
      "",
      "| Từ và từ loại | Nghĩa trong bài | Ví dụ |",
      "| --- | --- | --- |",
      ...review.vocabulary.map((row) => `| ${row.join(" | ")} |`),
      "",
    );
  lines.push("## Đọc thêm", "", sourceLinks, "");
  if (["participle-clauses", "perfect-gerunds"].includes(lesson.slug))
    lines.push(
      "- [British Council: Participle clauses](https://learnenglish.britishcouncil.org/free-resources/grammar/c1/participle-clauses)",
      "",
    );
  if (lesson.slug === "what-and-how-exclamations")
    lines.push(
      "- [Cambridge: Exclamations](https://dictionary.cambridge.org/grammar/british-grammar/exclamations.)",
      "",
    );
  if (lesson.slug === "singular-and-plural-nouns")
    lines.push(
      "- [Cambridge: Nouns — form, spelling and irregular plurals](https://dictionary.cambridge.org/grammar/british-grammar/nouns-form)",
      "",
    );
  if (lesson.slug === "a-and-an")
    lines.push(
      "- [British Council: Articles a, an and the](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2-grammar/articles-a-an-the)",
      "",
    );
  if (lesson.slug === "inversion")
    lines.push(
      "- [Cambridge: Inversion after negative adverbs](https://dictionary.cambridge.org/grammar/british-grammar/inversion)",
      "- [Cambridge: No sooner](https://dictionary.cambridge.org/grammar/british-grammar/no-sooner)",
      "- [Oxford: Hardly, when and before](https://www.oxfordlearnersdictionaries.com/definition/english/hardly)",
      "",
    );
  if (lesson.slug === "although-and-despite")
    lines.push(
      "- [Cambridge: Although and though, including reduced clauses](https://dictionary.cambridge.org/grammar/british-grammar/although-and-though)",
      "",
    );
  if (
    [
      "advanced-reporting",
      "perfect-gerunds",
      "gerunds-and-infinitives",
    ].includes(lesson.slug)
  )
    lines.push(
      "- [British Council: Verbs followed by -ing or infinitive](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/verbs-followed-ing-or-infinitive)",
      "",
    );
  if (lesson.slug === "advanced-reporting")
    lines.push(
      "- [Cambridge: Not with infinitives](https://dictionary.cambridge.org/grammar/british-grammar/not)",
      "",
    );
  lines.push(
    "---",
    "",
    `${i ? `[← ${curriculum[i - 1].title}](${lessonUrl(curriculum[i - 1])}) · ` : ""}[Mục lục](${collection})${i < curriculum.length - 1 ? ` · [${curriculum[i + 1].title} →](${lessonUrl(curriculum[i + 1])})` : ` · [${WORD_BATCH_SIZE} từ ngẫu nhiên →](${wordUrl})`}`,
    "",
  );
  await writeFile(
    new URL(`${folder}/${lesson.slug}.mdx`, out),
    lines.join("\n"),
    "utf8",
  );
}
const mixed = grades.map((grade) => {
  const lesson = curriculum.find((l) => l.grade === grade);
  return buildPractice(lesson)[grade % 2 ? 0 : 1];
});
const guide =
  header(
    "English Foundations: Lộ trình lớp 1–12",
    "Học tiếng Anh từ nền tảng đến nâng cao: giải thích tiếng Việt, ví dụ và bài tập tiếng Anh.",
    0,
  ) +
  `import EnglishTenseMap from "../../../components/EnglishTenseMap.astro";
import EnglishPractice from "../../../components/EnglishPractice.astro";

Lộ trình gồm **${curriculum.length} bài**, đi từ nhận diện từ và câu đơn đến các cấu trúc nâng cao. Phần giảng giải và lời giải bằng **tiếng Việt**; công thức, ví dụ và bài tập bằng **tiếng Anh**.

## Chọn điểm bắt đầu

${grades
  .map(
    (grade) =>
      `- **[Lớp ${grade}](${collection}#grade-${grade})** — ${curriculum
        .filter((l) => l.grade === grade)
        .map((l) => l.title)
        .join("; ")}.`,
  )
  .join("\n")}

Lộ trình đi từ kiến thức cơ bản đến nâng cao. Bạn có thể học tuần tự hoặc mở lại chủ điểm đang cần.

## Cách học để hiểu sâu

1. Đọc tình huống và thử giải thích ý nghĩa ví dụ trước khi nhìn công thức.
2. So sánh các dạng gần nhau: câu thay đổi ở đâu, nghĩa thay đổi thế nào?
3. Làm trắc nghiệm và điền từ. Sau khi chấm, đọc cả lời giải của câu sai.
4. Làm lại sau một khoảng nghỉ và thử thay ví dụ bằng tình huống của mình.

## Bản đồ 12 dạng thì

<EnglishTenseMap lang="vi" />

## Ký hiệu thường dùng

- **S** = chủ ngữ · **V** = động từ nguyên mẫu · **O** = tân ngữ.
- **V2** = dạng quá khứ · **V3** = quá khứ phân từ: go → went → gone.
- **V-ing** = dạng như reading, writing. **Clause** = mệnh đề có chủ ngữ và động từ.

## Tra từ khi đọc

Bôi đen một từ để tra nghĩa; bôi đen cụm/câu để dịch. Có thể nhập vào nút **Look up** ở góc màn hình.

## Ôn tập nhiều lớp

[Tự kiểm tra 40 câu trong 30 phút](/blogs/english-foundations/self-test.html) — lấy ngẫu nhiên từ cả 12 lớp, tự chấm và giải thích đáp án.

Mỗi câu dưới đây lấy từ một lớp. Nếu còn lúng túng, quay lại chủ điểm tương ứng trước khi học tiếp.

<EnglishPractice id="grade-mixed-review" lang="vi" questions={${JSON.stringify(mixed)}} />

## Mở rộng vốn từ

[${WORD_BATCH_SIZE} từ ngẫu nhiên từ nguồn mở rộng](${wordUrl}). Nghe cách đọc, tra từ chưa biết và lưu lại những từ hữu ích.
`;
await writeFile(new URL("00-study-guide.mdx", out), guide, "utf8");
const vocab =
  header(
    `English Foundations: ${WORD_BATCH_SIZE} từ ngẫu nhiên`,
    `Khám phá ${wideVocabulary.count.toLocaleString("vi-VN")} từ có sẵn định nghĩa WordNet, nút nghe và tra cứu bổ sung.`,
    999,
  ) +
  `import EnglishWordBank from "../../../components/EnglishWordBank.astro";

Mỗi lượt lấy **${WORD_BATCH_SIZE} từ**. Chế độ **Có ví dụ** chọn từ bộ **${wideVocabulary.withExamples.toLocaleString("vi-VN")} từ** có ngữ cảnh sẵn. Chọn **Tất cả từ** để khám phá đủ **${wideVocabulary.count.toLocaleString("vi-VN")} mục từ WordNet**; ví dụ còn thiếu sẽ tự tải từ Wiktionary khi có.

## Khám phá từ mới

<EnglishWordBank />

## Cách ôn từ

- Nghe từ, rồi nhấn **Tra nghĩa** để đọc định nghĩa và ví dụ nếu có. Nguồn Wiktionary bổ sung phiên âm, nghĩa và bản dịch khi tìm được.
- Dùng **Oxford** để đối chiếu cách dùng. Một số từ hiếm có thể không có trong từ điển dành cho người học.
- Chọn vài từ phù hợp với nhu cầu của bạn, rồi ôn lại sau một khoảng nghỉ.

[← Về lộ trình lớp 1–12](${collection})
`;
await writeFile(new URL("99-random-vocabulary.mdx", out), vocab, "utf8");
await writeFile(
  new URL("self-test.mdx", out),
  header(
    "English Foundations: Tự kiểm tra 40 câu",
    "Đề tiếng Anh ngẫu nhiên lớp 1–12: 40 câu trắc nghiệm và điền từ trong 30 phút, tự chấm điểm và giải thích đáp án.",
    1000,
    { tags: ["English Foundations"] },
  ) +
    `import EnglishExam from "../../../components/EnglishExam.astro";

Ôn lại kiến thức lớp 1–12 bằng một đề ngẫu nhiên. Đồng hồ chỉ bắt đầu khi bạn nhấn **Bắt đầu làm bài**.

<EnglishExam />

[← Về mục lục English Foundations](${collection})
`,
  "utf8",
);
const legacyTargets = [
  "/blogs/english-foundations/grade-01/am-is-are.html",
  "/blogs/english-foundations/grade-02/singular-and-plural-nouns.html",
  "/blogs/english-foundations/grade-03/present-simple.html",
  "/blogs/english-foundations/grade-05/past-simple.html",
  "/blogs/english-foundations/grade-05/future-simple.html",
  "/blogs/english-foundations/grade-04/wh-questions.html",
  "/blogs/english-foundations/grade-05/short-adjective-comparisons.html",
  "/blogs/english-foundations/grade-08/gerunds-and-infinitives.html",
  "/blogs/english-foundations/grade-08/passive-voice.html",
  "/blogs/english-foundations/grade-12/linking-clauses.html",
  "/blogs/english-foundations/grade-04/likes-and-would-like.html",
  wordUrl,
];
for (const [i, article] of articles.entries())
  await writeFile(
    new URL(article.slug + ".mdx", out),
    header(article.title, article.goal, 2000 + i, {
      draft: true,
      unlisted: true,
      redirectTo: legacyTargets[i],
    }) + "Bài đã chuyển sang lộ trình theo lớp.\n",
    "utf8",
  );
// The reader lookup is shared with the original prototype. Keep its English UI generation.
const translations = JSON.parse(
  await readFile(new URL("dictionary-en.json", import.meta.url), "utf8"),
);
let dictionary = await readFile(
  new URL("dictionary.mjs", import.meta.url),
  "utf8",
);
for (const [from, to] of Object.entries(translations).sort(
  (a, b) => b[0].length - a[0].length,
))
  dictionary = dictionary.split(from).join(to);
await writeFile(
  new URL("../../src/scripts/reader-dictionary.mjs", import.meta.url),
  "// Generated dictionary UI; edit blogs/english-foundations/dictionary.mjs.\n" +
    dictionary,
  "utf8",
);
await writeFile(
  new URL("../../src/data/reader-vocabulary.json", import.meta.url),
  JSON.stringify(
    vocabulary
      .slice(0, 160)
      .map(({ term, meaning, example }) => ({ term, meaning, example })),
    null,
    2,
  ) + "\n",
  "utf8",
);
console.log(
  `Generated ${curriculum.length} grade lessons, study guide, vocabulary practice and 12 legacy redirects.`,
);
