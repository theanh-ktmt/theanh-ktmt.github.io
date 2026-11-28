# English Foundations curriculum

The current review is a grade-based collection: **55 lessons across Grades 1–12**, a study guide and a separate vocabulary practice page. A 40-question, 30-minute self-test samples 3–4 questions from every grade, with both formats per grade; it auto-submits at expiry and gives per-question explanations and per-grade scores. Reopening the page or creating a new test starts a fresh attempt. The core follows all 51 checklist topics; four supporting lessons cover instructions, exclamations, advanced reporting and linking clauses. Explanations and answer rationales are in Vietnamese. Formulas, examples and exercise prompts are in English. This is a learning sequence based on the owner's checklist, not a claim about the official syllabus of a particular textbook.

- Curriculum and ordering: `curriculum.mjs`.
- Lesson introductions: `grade-intros.mjs`.
- Teaching content: `grade-teaching-vi.mjs`; foundational English examples are reused from `grade-teaching.mjs`.
- Detailed tense guides: `src/data/english-tense-guide.ts` and `src/data/english-tense-vi.ts`. Every form has use cases, positive/negative/question formulas and concrete examples, contrasts and common mistakes. SVG timelines and the linked 3 × 4 map support the explanations.
- Exercises: `grade-practice.mjs`, **1,000 questions** (500 multiple choice and 500 gap fills), with 18–22 questions available per lesson and 12 sampled on each visit or retake. Additional authored drills live in `extra-practice.mjs` and `extra-practice-advanced.mjs`. Multiple choice and short gap fills are checked in the browser. Only declared alternatives are accepted; normalisation ignores case, extra spaces, curly/straight apostrophes and terminal sentence punctuation. Submit shows results and Vietnamese explanations; Retake clears the attempt and shuffles the questions/options.
- Question text: `practice-text.mjs` separates `instruction` from `prompt`; extra drills declare both directly. `QuestionText.astro` and `question-text.js` render instructions as smaller muted English text above a larger English question stem, including retakes and mixed exams. Gap tasks specify a target word/form where needed. Only explicitly permitted alternatives are accepted, including next/following, if/whether, making/having made, when/before after hardly, and British/American spelling where applicable.
- Content review: teaching notes, all question groups and vocabulary meanings/examples were checked for unclear wording, missing context and overbroad rules. The a/an explanation allows shared context on first mention; past-simple forms include be; spelling letters are distinguished from pronunciation sounds; and the glossary distinguishes possessive s, subject S and IPA slashes. Relevant primary grammar references are linked within lessons.
- Generated content: `src/content/blog/english-foundations/grade-01/` through `grade-12/`. Each post has its own URL, title, description, language metadata and build-time OG image.
- Organisation: `studyGrade`, `lessonOrder`, `series` and `seriesOrder` frontmatter. The collection has twelve expandable grade groups; Writing retains Collections / All posts and existing filtering/pagination.
- Old twelve-chapter preview links remain as unlisted draft redirects to their closest new lesson. They do not appear as duplicate posts in the archive or related writing.
- Vocabulary: 100 distinct words sampled from 315 entries, with Vietnamese study meanings, English context sentences and Oxford lookup links. New 100 reshuffles; search, Hide meanings and Show 20 more work within the set. The complete initial set of 100 is present in static HTML.
- Pronunciation: all 315 words have cached IPA (with per-entry provenance/licence metadata). Every example and word has a speaker button using device SpeechSynthesis; the dictionary uses the same controller. No TTS API or recording requests. A local English voice is preferred; actual voice availability depends on the browser/device.
- Illustrations use original SVG compositions with vendored Tabler outline icons (MIT); licence and revision are preserved. Tables, explanations of formula symbols, mnemonics and exception notes support deeper reference.
- Writing uses one shared `English Foundations` tag for all these drafts. Its overview counts actual visible posts/collections/topics; no traffic metrics are invented. The collection ends with side-by-side vocabulary/test links.
- Mobile text selection exposes a bottom lookup/translate action. One word opens dictionary mode; a phrase or sentence opens translation mode.
- **Oxford TODO:** current meanings/examples are original study material, not Oxford extracts. Genuine Oxford content still requires an authorised dataset or suitable API access. The [official FAQ](https://developer.oxforddictionaries.com/faq) describes the sandbox limits. No Oxford API credentials are embedded and no Oxford API calls are made.

Generate the current curriculum with Node 24:

```powershell
node drafts/english-foundations/generate-blog-preview.mjs
$env:SHOW_DRAFTS='1'
$env:ASTRO_TELEMETRY_DISABLED='1'
npm.cmd run build --script-shell=cmd.exe
```

With Astro preview running, review:

- http://localhost:4321/blogs/collections/english-foundations.html
- http://localhost:4321/blogs/english-foundations/00-study-guide.html
- http://localhost:4321/blogs/english-foundations/99-random-vocabulary.html

The approved lessons, study guide, vocabulary practice and self-test use `draft: false` and are included in production builds, RSS and the sitemap. Legacy prototype redirects remain unlisted drafts. Future drafts can still be previewed with `SHOW_DRAFTS=1`; unpublished posts use noindex and do not load giscus. GitHub Actions builds and deploys main to GitHub Pages.

## Historical prototype notes

The standalone prototype described below remains as an earlier content-review reference. Use the integrated Writing pages for the current English-language review.

Chưa xuất bản blog. Toàn bộ nội dung ở ngoài `src/content/blog`, nên Astro không đưa các bản nháp vào site, RSS hoặc sitemap.

- `manuscript/00-overview.md`: phạm vi và mục lục series.
- `manuscript/01.md` đến `12.md`: bản đọc để duyệt, có note, ví dụ, đáp án và nguồn.
- `content.mjs`: 12 bài / 66 note và ngân hàng câu hỏi ngữ pháp, động từ.
- `vocabulary.mjs`: 160 từ/cụm từ chọn lọc trong 16 chủ đề, kèm nghĩa và ví dụ.
- `data.json`: dữ liệu tạo từ hai nguồn trên; không sửa trực tiếp.
- `index.html`, `app.mjs`, `style.css`: prototype tương tác, không framework.
- `dictionary.mjs`: prototype tra từ/dịch, chỉ gọi API khi người dùng yêu cầu.

Tạo lại bản đọc và dữ liệu:

```sh
node drafts/english-foundations/build.mjs
```

Mở bản duyệt local:

```sh
node drafts/english-foundations/serve.mjs
```

Truy cập `http://127.0.0.1:4331/`.

## Luồng dùng

1. Chọn bài → đọc các note ngắn, cấu trúc, ví dụ và lỗi dễ mắc.
2. Mở lời giải sau khi tự trả lời; đánh dấu nhớ/chưa nhớ ngay sau mỗi mục.
3. Tab Q&A → chọn bài, section, bộ câu và số câu → lượt ngẫu nhiên không lặp.
4. Ôn lại riêng câu chưa nhớ. Lưu trạng thái trên trình duyệt; không tự chấm đúng/sai.
5. Bôi đen một từ/cụm/câu → bấm Tra/Dịch. Desktop có nút cạnh vùng chọn; mobile dùng nút nổi phía dưới để không cản menu chọn chữ của hệ điều hành. Có ô nhập cho mọi thiết bị.
6. Một từ → định nghĩa Anh–Anh, phiên âm/audio nếu API có, nghĩa Việt; cụm/câu → bản dịch EN→VI.

## API và giới hạn thực tế

- [Free Dictionary API](https://dictionaryapi.dev/): endpoint công khai Anh–Anh; không cần key. Hiển thị liên kết nguồn mục từ và giấy phép trả về, nếu có.
- [MyMemory](https://mymemory.translated.net/doc/spec.php): dùng GET EN→VI, không ghi dữ liệu vào archive. Tối đa 500 byte/truy vấn; [mức miễn phí ẩn danh công bố](https://mymemory.translated.net/doc/usagelimits.php) là 5.000 ký tự/ngày. Không thêm email hay credential cá nhân.
- Word bank có sẵn nghĩa Việt thì hiển thị nghĩa tự biên soạn, tránh thêm request dịch.
- Cache tối đa 50 phản hồi trong bộ nhớ của phiên, timeout 10 giây, hủy truy vấn cũ và bỏ kết quả lỗi thời.
- Chỉ gửi từ/câu do người dùng chọn tra; không gửi toàn bài hoặc câu trả lời Q&A. Không tự phát audio, không preload audio.
- API cộng đồng không có cam kết uptime trong bản mẫu. Lỗi/404/hết lượt vẫn có Oxford/Cambridge/Google Translate để mở ngoài. Không dùng endpoint Google không chính thức và không đưa API key vào site tĩnh.
- Google Cloud Translation có mức dùng miễn phí nhưng cần project, billing và authentication; chưa được bật trong bản này. [Setup](https://cloud.google.com/translate/docs/setup) · [Pricing](https://cloud.google.com/translate/pricing).

## Điểm cần owner duyệt trước khi chuyển MDX

- Cách giải thích tiếng Việt và độ dài mỗi note.
- Phạm vi 12 bài; bài 10 có thể tách nếu bạn muốn mỗi bài ngắn hơn.
- Mức độ từ vựng: đây là bộ từ cốt lõi chọn lọc, không tuyên bố đầy đủ mọi SGK từ lớp 1–12.
- Đáp án mở chỉ là gợi ý; nhãn cấp độ nội bộ không phải kết quả đánh giá CEFR hay mapping chính thức từng lớp.
- Lưu ý dùng API có hạn mức so với bật dịch vụ có billing/proxy sau này.
- Khi duyệt xong mới chuyển thành blog MDX, chọn slug, frontmatter và bổ sung phần luyện nghe/nói nếu cần. Chưa tạo ngày xuất bản, chưa tạo URL public hay Discussion cho các bài này.
