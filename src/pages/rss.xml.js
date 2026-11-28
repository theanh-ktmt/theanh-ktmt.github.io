import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = (await getCollection("blog")).filter(
    (post) => !post.data.draft && !post.data.unlisted,
  );
  return rss({
    title: "The Anh Tran — Blog",
    description:
      "Notes on agent loops, world models, LLM inference, and GPU performance.",
    site: context.site,
    items: posts
      .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
      .map((p) => ({
        title: p.data.title,
        description: p.data.description,
        pubDate: p.data.date,
        link: `/blogs/${p.id}.html`,
      })),
  });
}
