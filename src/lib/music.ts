import { getCollection } from "astro:content";
import { todayInChicago } from "./dates";

export async function getShows() {
  const today = todayInChicago();
  // Shows without a venue are kept in the data but hidden until one is found.
  const all = await getCollection("shows", (s) => Boolean(s.data.venue));
  const upcoming = all
    .filter((s) => s.data.date >= today)
    .sort((a, b) => a.data.date.localeCompare(b.data.date));
  const past = all
    .filter((s) => s.data.date < today)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  return { upcoming, past };
}

export async function getPosts() {
  const posts = await getCollection("posts", (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getReleases() {
  const releases = await getCollection("releases");
  return releases.sort(
    (a, b) =>
      b.data.year - a.data.year || (b.data.date ?? "").localeCompare(a.data.date ?? ""),
  );
}

/** Videos, newest first. */
export async function getVideos() {
  return (await getCollection("videos")).sort((a, b) => b.data.date.localeCompare(a.data.date));
}
