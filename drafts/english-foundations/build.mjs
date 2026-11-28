import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { articles, questions, sources, meta, irregular } from "./content.mjs";
import { vocabulary, vocabularyQuestions } from "./vocabulary.mjs";
export const data = {
  meta,
  articles,
  sources,
  vocabulary,
  irregular,
  questions: [...questions, ...vocabularyQuestions],
};
const root = new URL("./", import.meta.url);
const out = (path, text) => writeFile(new URL(path, root), text, "utf8");
await mkdir(new URL("manuscript/", root), { recursive: true });
await out("data.json", JSON.stringify(data, null, 2));
for (const article of articles) {
  const body = [
    `# ${article.id}. ${article.title}`,
    "",
    meta.status,
    "",
    article.goal,
    "",
  ];
  for (const note of article.notes) {
    body.push(
      `## ${note.title} · ${note.level}`,
      "",
      note.rule,
      "",
      `**Cấu trúc:** \`${note.form}\``,
      "",
      `> ${note.example}`,
      `>`,
      `> ${note.vi}`,
      "",
      `**Lỗi cần tránh:** ${note.wrong}`,
      `**Cách sửa:** ${note.fix}`,
      "",
      `**Tự kiểm tra:** ${note.prompt}`,
      "",
      "<details><summary>Xem lời giải</summary>",
      "",
      note.answer,
      "",
      note.why,
      "",
      "</details>",
      "",
    );
  }
  if (article.id === "04") {
    body.push("## Động từ bất quy tắc chọn lọc", "");
    for (const [v, v2, v3, meaning] of irregular)
      body.push(`- **${v} → ${v2} → ${v3}**: ${meaning}.`);
  }
  if (article.id === "12") {
    for (const topic of new Set(vocabulary.map((v) => v.topic))) {
      body.push("", `## ${topic}`, "");
      for (const v of vocabulary.filter((v) => v.topic === topic))
        body.push(`- **${v.term}** (${v.pos}): ${v.meaning}. ${v.example}`);
    }
  }
  body.push(
    "",
    "## Nguồn để đối chiếu",
    "",
    ...article.refs.map((id) => {
      const s = sources.find((s) => s.id === id);
      return `- [${s.name}](${s.url})`;
    }),
    "",
    "Giải thích, ví dụ và câu hỏi được biên soạn riêng cho bản nháp này; không chép bài tập từ các nguồn tham khảo.",
  );
  await out(`manuscript/${article.id}.md`, body.join("\n") + "\n");
}
await out(
  "manuscript/00-overview.md",
  [
    `# ${meta.title}`,
    "",
    meta.status,
    "",
    meta.scope,
    "",
    meta.limits,
    "",
    meta.method,
    "",
    "## Mục lục dự kiến",
    "",
    ...articles.map((a) => `- [${a.id}. ${a.title}](${a.id}.md) — ${a.goal}`),
    "",
    "## Quy ước",
    "",
    "- S = chủ ngữ; V = động từ; O = tân ngữ; N = danh từ; adj = tính từ; adv = trạng từ.",
    "- V nguyên mẫu là dạng không có to; V2/V3 là dạng quá khứ/phân từ quá khứ; V-ing là dạng thêm -ing.",
    "- “12 thì” là bảng ôn theo thời gian/thể thường dùng trong học tập. Về phân tích ngữ pháp, tương lai có nhiều cách diễn đạt, không phải một đuôi thì riêng.",
    "- Đáp án bài viết mở là đáp án tham khảo; chấp nhận cách diễn đạt khác đúng ngữ cảnh.",
    "- Anh–Anh là hướng chính; ghi chú biến thể Anh–Mỹ khi cần.",
    "- Lớp 1–12 là phạm vi học phổ thông mong muốn, không khẳng định mỗi mục ở đúng một lớp hay bao phủ mọi bộ SGK.",
    "",
    "## Nguồn tổng hợp",
    "",
    ...sources.map((s) => `- [${s.name}](${s.url})`),
    "",
  ].join("\n"),
);
console.log(
  JSON.stringify({
    articles: articles.length,
    sections: articles.reduce((n, a) => n + a.notes.length, 0),
    vocabulary: vocabulary.length,
    questions: data.questions.length,
    output: fileURLToPath(root),
  }),
);
