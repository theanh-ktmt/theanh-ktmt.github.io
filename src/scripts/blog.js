const archive = document.querySelector("[data-archive]");
if (archive) {
  const search = document.querySelector("#blog-search");
  const sort = document.querySelector("#blog-sort");
  const results = document.querySelector("#blog-results");
  const posts = [
    ...document
      .querySelector("#all-posts")
      .content.querySelectorAll("[data-post]"),
  ];
  const collections = [
    ...document
      .querySelector("#all-collections")
      .content.querySelectorAll("[data-writing-collection]"),
  ];
  const size = Number(archive.dataset.size);
  let tag = "";
  let view = archive.dataset.defaultView;
  function render(reset = false) {
    const params = new URLSearchParams(location.search);
    if (!reset) {
      search.value = params.get("q") || "";
      sort.value = ["newest", "oldest", "title"].includes(params.get("sort"))
        ? params.get("sort")
        : "newest";
      tag = params.get("tag") || "";
      view = ["posts", "collections"].includes(params.get("view"))
        ? params.get("view")
        : /\/blogs\/(?:posts\.html|page\/)/.test(location.pathname)
          ? "posts"
          : collections.length
            ? "collections"
            : "posts";
    }
    const q = search.value.trim().toLocaleLowerCase();
    const matchingPosts = posts.filter(
      (post) =>
        (!tag || JSON.parse(post.dataset.tags).includes(tag)) &&
        [post.dataset.title, post.dataset.description, post.dataset.tags]
          .join(" ")
          .toLocaleLowerCase()
          .includes(q),
    );
    const matchingIds = new Set(
      matchingPosts.map((post) => post.dataset.postId),
    );
    const filtered =
      view === "posts"
        ? [...matchingPosts]
        : [
            ...collections.filter((collection) =>
              JSON.parse(collection.dataset.postIds).some((id) =>
                matchingIds.has(id),
              ),
            ),
            ...matchingPosts.filter((post) => !post.dataset.collectionId),
          ];
    filtered.sort((a, b) =>
      sort.value === "title"
        ? a.dataset.title.localeCompare(b.dataset.title)
        : (Date.parse(a.dataset.date) - Date.parse(b.dataset.date)) *
          (sort.value === "oldest" ? 1 : -1),
    );
    const total = Math.max(1, Math.ceil(filtered.length / size));
    const pathPage =
      Number(location.pathname.match(/\/page\/(\d+)\.html$/)?.[1]) || 1;
    const page = reset
      ? 1
      : Math.min(total, Math.max(1, Number(params.get("page")) || pathPage));
    results.replaceChildren(
      ...filtered.slice((page - 1) * size, page * size).map((item) => {
        const clone = item.cloneNode(true);
        if (q && clone.hasAttribute("data-writing-collection")) {
          const matches = matchingPosts.filter(
            (post) => post.dataset.collectionId === clone.dataset.collectionId,
          );
          const hint = clone.querySelector("[data-collection-matches]");
          if (matches.length) {
            hint.hidden = false;
            hint.append(document.createTextNode("Matches: "));
            const a = document.createElement("a");
            const sourceLink = matches[0].querySelector("h2 a");
            a.href = sourceLink.getAttribute("href");
            a.textContent = matches[0].dataset.title.replace(
              /^English Foundations\s*\d+\s*:\s*/i,
              "",
            );
            hint.append(a);
            if (matches.length > 1)
              hint.append(
                document.createTextNode(" + " + (matches.length - 1) + " more"),
              );
          }
        }
        return clone;
      }),
    );
    document.querySelector("#blog-empty").hidden = filtered.length !== 0;
    const groupCount = filtered.filter((item) =>
      item.hasAttribute("data-writing-collection"),
    ).length;
    const postCount = filtered.length - groupCount;
    const label =
      view === "posts"
        ? filtered.length + " posts"
        : [
            groupCount
              ? groupCount +
                " " +
                (groupCount === 1 ? "collection" : "collections")
              : "",
            postCount
              ? postCount +
                " standalone " +
                (postCount === 1 ? "post" : "posts")
              : "",
          ]
            .filter(Boolean)
            .join(" · ") || "No results";
    document.querySelector("#results-status").textContent =
      label + " · page " + page + " of " + total;
    document
      .querySelectorAll("[data-tag]")
      .forEach((a) =>
        a.setAttribute("aria-current", String(a.dataset.tag === tag)),
      );
    const current = new URLSearchParams();
    if (q) current.set("q", search.value.trim());
    if (tag) current.set("tag", tag);
    if (sort.value !== "newest") current.set("sort", sort.value);
    const urlFor = (n, mode = view) => {
      const path =
        mode === "collections"
          ? n === 1
            ? "/blogs.html"
            : "/blogs/collections/page/" + n + ".html"
          : n === 1
            ? "/blogs/posts.html"
            : "/blogs/page/" + n + ".html";
      return path + (current.size ? "?" + current : "");
    };
    document.querySelectorAll("[data-writing-view]").forEach((a) => {
      a.href = urlFor(1, a.dataset.writingView);
      if (a.dataset.writingView === view)
        a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const pager = document.querySelector("#blog-pagination");
    pager.replaceChildren();
    function link(n, label, rel) {
      const a = document.createElement("a");
      a.href = urlFor(n);
      a.textContent = label;
      if (n === page && !rel) a.setAttribute("aria-current", "page");
      if (rel) a.rel = rel;
      pager.append(a);
    }
    if (page > 1) link(page - 1, "← Previous", "prev");
    if (total > 1) for (let n = 1; n <= total; n++) link(n, String(n));
    if (page < total) link(page + 1, "Next →", "next");
    if (reset) history.replaceState(null, "", urlFor(1));
    document.title =
      "Writing" +
      (view === "posts" &&
      (collections.length || location.pathname !== "/blogs.html")
        ? " - All posts"
        : "") +
      (page > 1 ? " - Page " + page : "") +
      " - The Anh Tran";
  }
  search.addEventListener("input", () => render(true));
  sort.addEventListener("change", () => render(true));
  document.querySelector("#blog-filters").addEventListener("submit", (e) => {
    e.preventDefault();
    render(true);
  });
  document.querySelectorAll("[data-tag]").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      tag = a.dataset.tag;
      render(true);
    }),
  );
  document.querySelectorAll("[data-writing-view]").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      view = a.dataset.writingView;
      render(true);
    }),
  );
  window.addEventListener("popstate", () => render());
  render();
}
