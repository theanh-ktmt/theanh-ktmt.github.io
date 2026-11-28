import { mountDictionary } from "./dictionary.mjs";
const data = await fetch("./data.json").then((r) => r.json());
const { articles, questions, vocabulary, sources, meta } = data;
const host = document.querySelector("#reading-content");
const search = document.querySelector("#search");
const contents = document.querySelector("#contents");
const storage = "english-foundations-review-v1";
let marks = {};
try {
  marks = JSON.parse(localStorage.getItem(storage) || "{}");
  if (!marks || Array.isArray(marks) || typeof marks !== "object") marks = {};
} catch {}
let articleId = "01",
  view = "notes",
  term = "",
  topic = "",
  scope = "all",
  section = "all",
  pool = "all",
  count = 10;
let session = [],
  index = 0,
  revealed = false,
  graded = false,
  skipped = new Set();
const dictionary = mountDictionary({ vocabulary });
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const normalize = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
const matches = (s) => normalize(s).includes(normalize(term));
const current = () => articles.find((a) => a.id === articleId);
function save(id, correct) {
  marks[id] = { correct, at: new Date().toISOString() };
  try {
    localStorage.setItem(storage, JSON.stringify(marks));
  } catch {}
  document.querySelector("#status").textContent = correct
    ? "Đã đánh dấu: nhớ được."
    : "Đã đánh dấu: cần ôn lại.";
}
function nav() {
  contents.innerHTML = articles
    .filter((a) => !term || matches(JSON.stringify(a)))
    .map(
      (a) =>
        `<button data-article="${a.id}" class="${a.id === articleId ? "active" : ""}" ${a.id === articleId ? 'aria-current="page"' : ""}>${a.id} / ${esc(a.title)}</button>`,
    )
    .join("");
}
function setView(next) {
  view = next;
  document
    .querySelectorAll("[data-view]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.view === next)),
    );
  render();
}
const stats = () =>
  `<p class="score">Đã tự đánh giá ${Object.keys(marks).filter((id) => questions.some((q) => q.id === id)).length}/${questions.length} câu · Không phải điểm thi</p>`;
function grading(q) {
  const mark = marks[q.id];
  return `<div class="grade-row"><button data-grade="${q.id}" data-correct="true" aria-pressed="${mark?.correct === true}">${mark?.correct === true ? "Đã đánh dấu: nhớ" : "Mình nhớ được"}</button><button data-grade="${q.id}" data-correct="false" aria-pressed="${mark?.correct === false}">${mark?.correct === false ? "Đã đánh dấu: cần ôn" : "Mình chưa nhớ"}</button></div>`;
}
function notes() {
  const a = current();
  const list = a.notes.filter((n) => !term || matches(JSON.stringify(n)));
  host.innerHTML = `<p class="eyebrow">ENGLISH FOUNDATIONS / ${a.id} / BẢN THẢO</p><h1>${esc(a.title)}</h1><p class="lead">${esc(a.goal)}</p><div class="meta"><span>${a.notes.length} mục ngắn</span><span>Ví dụ và câu hỏi tự biên soạn</span><span>Giải thích Việt / ví dụ Anh</span></div>${list.length ? "" : "<p>Không có note khớp từ tìm. Thử từ khác hoặc xóa ô tìm kiếm.</p>"}${list
    .map((n) => {
      const qs = questions.filter((q) => q.section === n.id);
      return `<section class="note" id="${n.id}"><div class="note-title"><h2>${esc(n.title)}</h2><span class="level">${esc(n.level)}</span></div><p>${esc(n.rule)}</p><div class="formula">${esc(n.form)}</div><p class="example" lang="en">${esc(n.example)}</p><p class="translation">${esc(n.vi)}</p><div class="pitfall"><p class="wrong">Cần sửa: ${esc(n.wrong)}</p><p class="right">Cách sửa: ${esc(n.fix)}</p></div><p class="small muted">Tự trả lời trước khi mở lời giải.</p>${qs.map((q) => `<details><summary>${esc(q.prompt)}</summary><p><strong>${esc(q.answer)}</strong></p><p class="muted">${esc(q.why)}</p>${grading(q)}</details>`).join("")}<button data-practice="${n.id}">Ôn ${qs.length} câu của mục này</button></section>`;
    })
    .join("")}<h2>Nguồn để đối chiếu</h2><ul class="source-list">${a.refs
    .map((id) => {
      const s = sources.find((s) => s.id === id);
      return `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ↗</a></li>`;
    })
    .join(
      "",
    )}</ul><p class="small muted">Nội dung đang chờ bạn duyệt trước khi chuyển thành blog. Không gán cứng chủ điểm cho từng lớp hay sao chép bài tập nguồn.</p><div class="inline"><button data-previous ${a.id === "01" ? "disabled" : ""}>Bài trước</button><button data-next ${a.id === "12" ? "disabled" : ""}>Bài tiếp</button></div>`;
}
function words() {
  const list = vocabulary.filter(
    (v) =>
      (!topic || v.topic === topic) &&
      (!term || matches(Object.values(v).join(" "))),
  );
  host.innerHTML = `<p class="eyebrow">WORD BANK / CHỌN LỌC</p><h1>Từ vựng theo ngữ cảnh.</h1><p class="lead">${vocabulary.length} từ và cụm từ, chia theo ${new Set(vocabulary.map((v) => v.topic)).size} chủ đề. Đây là danh sách khởi đầu để ôn nền tảng, không phải toàn bộ từ lớp 1–12. Chạm vào từ để mở từ điển.</p><label for="vocab-topic">Chủ đề</label><select id="vocab-topic"><option value="">Tất cả chủ đề</option>${[...new Set(vocabulary.map((v) => v.topic))].map((t) => `<option ${topic === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select><p class="small muted">${list.length} kết quả · Anh–Anh mặc định; có thêm nghĩa Việt</p>${list.map((v) => `<div class="word-row"><div><button data-lookup="${esc(v.term)}" lang="en">${esc(v.term)}</button> <span class="small muted">(${esc(v.pos)})</span><p class="small muted">${esc(v.topic)}</p></div><div><p>${esc(v.meaning)}</p><p class="example" lang="en">${esc(v.example)}</p></div></div>`).join("") || "<p>Không tìm thấy từ phù hợp. Thử xóa bộ lọc hoặc dùng nút tra từ.</p>"}`;
}
function eligible() {
  return questions.filter(
    (q) =>
      (scope === "all" || q.article === scope) &&
      (section === "all" || q.section === section) &&
      (pool === "all" ||
        (pool === "wrong" ? marks[q.id]?.correct === false : !marks[q.id])),
  );
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function begin() {
  session = shuffle(eligible()).slice(0, count);
  index = 0;
  revealed = false;
  graded = false;
  skipped = new Set();
  review();
}
function review() {
  const opts =
    scope === "all" ? [] : articles.find((a) => a.id === scope).notes;
  const sections = [
    ...opts.map((n) => ({ value: n.id, label: n.title })),
    ...(scope === "04"
      ? [{ value: "irregular", label: "Động từ bất quy tắc" }]
      : []),
    ...(scope === "12" ? [{ value: "vocabulary", label: "Bộ từ vựng" }] : []),
  ];
  host.innerHTML = `<p class="eyebrow">ACTIVE RECALL / TỰ ĐÁNH GIÁ</p><h1>Nhớ trước. Xem sau.</h1><p class="lead">Chọn nội dung và số câu; bộ câu được xáo trộn không lặp trong mỗi lượt. Bạn có thể gõ câu trả lời nháp, xem đáp án rồi tự đánh dấu. Bản nháp không tự chấm và không gửi câu trả lời lên server.</p>${stats()}<div class="controls"><label>Phạm vi<select id="review-scope"><option value="all">Toàn bộ series</option>${articles.map((a) => `<option value="${a.id}" ${scope === a.id ? "selected" : ""}>${a.id}. ${esc(a.title)}</option>`).join("")}</select></label><label>Mục<select id="review-section"><option value="all">Tất cả mục</option>${sections.map((n) => `<option value="${n.value}" ${section === n.value ? "selected" : ""}>${esc(n.label)}</option>`).join("")}</select></label><label>Bộ câu<select id="review-pool"><option value="all">Tất cả câu</option><option value="wrong" ${pool === "wrong" ? "selected" : ""}>Câu đã đánh dấu chưa nhớ</option><option value="new" ${pool === "new" ? "selected" : ""}>Câu chưa tự đánh giá</option></select></label><label>Số câu<select id="review-count">${[5, 10, 20].map((n) => `<option ${n === count ? "selected" : ""}>${n}</option>`).join("")}</select></label></div><p class="small muted">${eligible().length} câu phù hợp · Kết quả được lưu trên trình duyệt này.</p><button id="start-review" class="primary">Bắt đầu lượt ôn ngẫu nhiên</button><div id="session"></div>`;
  const box = document.querySelector("#session");
  if (!session.length) return;
  if (index >= session.length) {
    const answered = session.filter((q) => !skipped.has(q.id));
    const yes = answered.filter((q) => marks[q.id]?.correct === true).length;
    box.innerHTML = `<section class="review-card"><h2>Hoàn tất lượt ôn.</h2><p>${session.length} câu · Bạn tự đánh dấu nhớ được ${yes}, cần ôn ${answered.length - yes}, bỏ qua ${skipped.size}.</p><p class="muted">Đây là mức độ bạn tự cảm nhận, không phải xác nhận câu trả lời đúng ngữ pháp.</p><button data-retry-wrong>Ôn câu đã đánh dấu chưa nhớ</button></section>`;
    return;
  }
  const q = session[index];
  box.innerHTML = `<section class="review-card"><p class="eyebrow">CÂU ${index + 1}/${session.length} · ${esc(q.type)} · ${esc(q.level)}</p><h2>${esc(q.prompt)}</h2><label for="your-answer">Bạn thử trả lời (không bắt buộc)</label><textarea id="your-answer" class="review-response" placeholder="Tự nhớ hoặc gõ câu trả lời nháp…"></textarea><button id="reveal" class="primary" ${revealed ? "hidden" : ""}>Xem đáp án & giải thích</button>${revealed ? `<div class="review-answer"><p><strong>${esc(q.answer)}</strong></p><p class="muted">${esc(q.why)}</p></div><div class="grade-row"><button data-session-grade="true">Mình nhớ được</button><button data-session-grade="false">Mình chưa nhớ</button></div>` : ""}<div class="inline"><button id="skip-question">Bỏ qua</button><button id="next-question" ${graded ? "" : "disabled"}>Câu tiếp</button></div><p id="grade-status" class="small muted" role="status"></p></section>`;
}
function outline() {
  host.innerHTML = `<p class="eyebrow">ĐỀ XUẤT SERIES / ${meta.updated}</p><h1>English Foundations.</h1><p class="lead">${esc(meta.scope)}</p><div class="meta"><span>${articles.length} bài dự kiến</span><span>${articles.reduce((sum, a) => sum + a.notes.length, 0)} note</span><span>${vocabulary.length} từ/cụm từ</span><span>${questions.length} câu ôn</span></div><p>${esc(meta.limits)}</p><p>${esc(meta.method)}</p><h2>Lộ trình bài viết</h2>${articles.map((a) => `<div class="outline-row"><span class="muted">${a.id}</span><div><button data-article="${a.id}">${esc(a.title)}</button><p class="muted small">${esc(a.goal)}</p><span class="small">${a.notes.length} note · ${questions.filter((q) => q.article === a.id).length} câu ôn</span></div></div>`).join("")}<h2>Quy ước và phạm vi</h2><ul><li>S = chủ ngữ; V = động từ; O = tân ngữ; N = danh từ; V2/V3 = quá khứ/phân từ quá khứ.</li><li>“12 thì” là cách lập bảng ôn thời gian/thể. Tương lai còn được diễn đạt bằng going to, lịch trình và cuộc hẹn.</li><li>Nhãn Cơ bản / Củng cố / Mở rộng là ưu tiên ôn của series; không gán chính xác lớp học hay CEFR.</li><li>Nghe, nói và phát âm đầy đủ chưa thuộc bản này. Note không thay thế việc luyện sử dụng ngôn ngữ.</li><li>Ví dụ và bài tập tự biên soạn. Đáp án mở có thể có nhiều cách đúng; người học tự đánh giá sau khi xem giải thích.</li></ul><h2>Tra từ và dịch trong bản mẫu</h2><p>Một từ: tra Anh–Anh qua Free Dictionary API, kèm nghĩa Việt từ word bank hoặc MyMemory. Cụm/câu: EN→VI qua MyMemory. Chỉ gửi khi bạn bấm tra; cache tối đa 50 phản hồi trong phiên. Không cần tài khoản hay API key.</p><p class="muted">MyMemory giới hạn truy vấn 500 byte và 5.000 ký tự/ngày cho dùng ẩn danh theo tài liệu hiện tại. API miễn phí không có cam kết uptime trong bản mẫu. Khi lỗi/hết lượt có link Oxford, Cambridge và Google Translate dự phòng. Không dùng API Google không chính thức.</p><ul class="source-list"><li><a href="https://dictionaryapi.dev/" target="_blank" rel="noopener noreferrer">Free Dictionary API</a></li><li><a href="https://mymemory.translated.net/doc/usagelimits.php" target="_blank" rel="noopener noreferrer">MyMemory: hạn mức</a></li><li><a href="https://mymemory.translated.net/doc/spec.php" target="_blank" rel="noopener noreferrer">MyMemory: đặc tả API</a></li></ul><h2>Nguồn để đối chiếu nội dung</h2><ul class="source-list">${sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a></li>`).join("")}</ul><h2>Bạn có thể duyệt theo 4 điểm</h2><ol><li>Độ ngắn và cách giải thích trong một note có vừa nhu cầu không?</li><li>Phạm vi 12 bài và mức Cơ bản / Mở rộng có hợp lý không?</li><li>Cách xem lời giải, tự đánh dấu và ôn lại có thuận tiện không?</li><li>Popup tra từ/dịch có dễ thao tác khi đọc trên điện thoại không?</li></ol><p class="small muted">Chưa xuất bản, chưa đưa vào RSS/sitemap hay giscus. Chỉ chuyển thành MDX blog sau khi bạn duyệt.</p>`;
}
function render() {
  nav();
  ({ notes, vocab: words, review, outline })[view]();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.view) {
    setView(b.dataset.view);
    return;
  }
  if (b.dataset.article) {
    articleId = b.dataset.article;
    term = "";
    search.value = "";
    setView("notes");
    return;
  }
  if (b.dataset.lookup) {
    dictionary.open(b.dataset.lookup);
    return;
  }
  if (b.dataset.practice) {
    scope = articleId;
    section = b.dataset.practice;
    pool = "all";
    setView("review");
    begin();
    return;
  }
  if (b.dataset.grade) {
    save(b.dataset.grade, b.dataset.correct === "true");
    const group = b.closest(".grade-row");
    for (const button of group.children)
      button.setAttribute("aria-pressed", String(button === b));
    return;
  }
  if (b.hasAttribute("data-previous") || b.hasAttribute("data-next")) {
    const pos = articles.findIndex((a) => a.id === articleId);
    articleId = articles[pos + (b.hasAttribute("data-next") ? 1 : -1)].id;
    render();
    document.querySelector("#main").scrollIntoView();
  }
  if (b.id === "start-review") {
    begin();
    return;
  }
  if (b.id === "reveal") {
    revealed = true;
    const draft = document.querySelector("#your-answer").value;
    review();
    document.querySelector("#your-answer").value = draft;
    return;
  }
  if (b.dataset.sessionGrade) {
    save(session[index].id, b.dataset.sessionGrade === "true");
    graded = true;
    document.querySelector("#next-question").disabled = false;
    document.querySelector("#grade-status").textContent =
      b.dataset.sessionGrade === "true"
        ? "Đã đánh dấu nhớ được."
        : "Đã đánh dấu cần ôn lại.";
    return;
  }
  if (b.id === "next-question" || b.id === "skip-question") {
    if (b.id === "skip-question") skipped.add(session[index].id);
    index++;
    revealed = false;
    graded = false;
    review();
    return;
  }
  if (b.hasAttribute("data-retry-wrong")) {
    pool = "wrong";
    section = "all";
    begin();
    return;
  }
  if (b.id === "theme-toggle") {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("ef-theme", root.dataset.theme);
    } catch {}
  }
});
document.addEventListener("change", (e) => {
  const { id, value } = e.target;
  if (id === "vocab-topic") {
    topic = value;
    words();
    return;
  }
  if (id === "review-scope") {
    scope = value;
    section = "all";
    session = [];
    review();
  }
  if (id === "review-section") {
    section = value;
    session = [];
    review();
  }
  if (id === "review-pool") {
    pool = value;
    session = [];
    review();
  }
  if (id === "review-count") {
    count = Number(value);
    session = [];
    review();
  }
});
search.addEventListener("input", () => {
  term = search.value;
  const first = articles.find((a) => matches(JSON.stringify(a)));
  if (view === "notes" && first && !matches(JSON.stringify(current())))
    articleId = first.id;
  render();
  search.focus();
});
render();
