import { getCollection } from "astro:content";

// Unpublished drafts appear only in dev or an explicitly requested local build.
export async function getVisiblePosts({ includeUnlisted = false } = {}) {
  const preview = import.meta.env.DEV || process.env.SHOW_DRAFTS === "1";
  return (await getCollection("blog"))
    .filter((post) => preview || !post.data.draft)
    .filter((post) => includeUnlisted || !post.data.unlisted)
    .sort(
      (a, b) =>
        b.data.date.valueOf() - a.data.date.valueOf() ||
        (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0) ||
        a.data.title.localeCompare(b.data.title),
    );
}
