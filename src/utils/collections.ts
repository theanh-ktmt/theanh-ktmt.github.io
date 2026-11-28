import type { CollectionEntry } from "astro:content";
type Post = CollectionEntry<"blog">;
export function collectionSlug(name: string) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export function collectionUrl(name: string) {
  return `/blogs/collections/${collectionSlug(name)}.html`;
}
export function writingCollections(posts: Post[]) {
  const grouped = new Map<string, Post[]>();
  for (const post of posts) {
    if (!post.data.series) continue;
    const items = grouped.get(post.data.series) || [];
    items.push(post);
    grouped.set(post.data.series, items);
  }
  return [...grouped]
    .map(([title, items]) => {
      const ordered = [...items].sort(
        (a, b) =>
          (a.data.seriesOrder ?? 999) - (b.data.seriesOrder ?? 999) ||
          a.data.title.localeCompare(b.data.title),
      );
      const guide = ordered.find((p) => p.data.seriesOrder === 0);
      const chapters = ordered.filter((p) => p !== guide);
      return {
        id: collectionSlug(title),
        title,
        url: collectionUrl(title),
        posts: ordered,
        chapters,
        guide,
        description: guide?.data.description || ordered[0].data.description,
        tags: [...new Set(items.flatMap((p) => p.data.tags))].sort(),
        date: new Date(Math.max(...items.map((p) => p.data.date.valueOf()))),
        draft: items.some((p) => p.data.draft),
      };
    })
    .sort(
      (a, b) =>
        b.date.valueOf() - a.date.valueOf() || a.title.localeCompare(b.title),
    );
}
export type WritingCollection = ReturnType<typeof writingCollections>[number];
export type WritingItem =
  | { kind: "collection"; collection: WritingCollection }
  | { kind: "post"; post: Post };
export function groupedWriting(posts: Post[]): WritingItem[] {
  return [
    ...writingCollections(posts).map((collection) => ({
      kind: "collection" as const,
      collection,
    })),
    ...posts
      .filter((p) => !p.data.series)
      .map((post) => ({ kind: "post" as const, post })),
  ].sort((a, b) => {
    const ad = a.kind === "collection" ? a.collection.date : a.post.data.date;
    const bd = b.kind === "collection" ? b.collection.date : b.post.data.date;
    return bd.valueOf() - ad.valueOf();
  });
}
