import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "../../lib/music";

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: "Nick Harris",
    description: "Posts from Nick Harris: announcements, recordings, and show notes.",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      categories: [post.data.type],
      link: `/music/posts/${post.id}`,
    })),
  });
}
