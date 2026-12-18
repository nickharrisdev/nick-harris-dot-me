import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { parse } from "yaml";
import { namedColors, resolveColor } from "./lib/colors";

/** Turn "Lee Ketch" + "The Lowdown" into "lee-ketch-the-lowdown". */
const slugify = (...parts: string[]) =>
  parts
    .join(" ")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** YYYY-MM-DD, kept as a plain string so no time zone can shift the day. */
const isoDate = z.iso.date();

const shows = defineCollection({
  loader: file("src/data/shows.yaml", {
    parser: (text) =>
      (parse(text) as Record<string, string>[]).map((s) => ({
        ...s,
        id: slugify(String(s.date), s.band, s.venue ?? ""),
      })),
  }),
  schema: ({ image }) => z.object({
    date: isoDate,
    band: z.string(),
    // Other acts on the bill, in the order they're listed. Shown as "with A, B, and C".
    with: z.array(z.string()).optional(),
    venue: z.string().optional(),
    city: z.string().optional(),
    link: z.url().optional(),
    post: z.string().optional(),
    // true when the venue is a best guess; the site says "venue unconfirmed".
    unsure: z.boolean().optional(),
    // Where the show came from: tweet links, or "Facebook post YYYY-MM-DD" pointing
    // into Nick's exports. For reference only; never shown on the site.
    sources: z.array(z.string()).optional(),
    // A show poster: an image under src/assets/posters/ (path relative to this
    // data file) and short alt text naming who's on it. Shown on the home page
    // for upcoming shows, and behind a "poster" toggle everywhere else.
    // `credit` is who made it, shown as "Poster by …".
    poster: z
      .object({
        src: image(),
        alt: z.string(),
        credit: z.string().optional(),
      })
      .optional(),
  }),
});

const releases = defineCollection({
  loader: file("src/data/releases.yaml", {
    parser: (text) =>
      (parse(text) as Record<string, string>[]).map((r) => ({
        ...r,
        id: slugify(r.artist, r.title),
      })),
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    artist: z.string(),
    year: z.number().int(),
    date: isoDate.optional(),
    // The cover: an image under src/assets/covers/ (path relative to releases.yaml),
    // so Astro serves small webp copies instead of the original.
    image: image(),
    role: z.enum(["main", "appearance"]),
    links: z
      .object({
        bandcamp: z.url(),
        spotify: z.url(),
        appleMusic: z.url(),
        youtubeMusic: z.url(),
        youtube: z.url(),
        download: z.url(),
      })
      .partial()
      .optional(),
  }),
});

const videos = defineCollection({
  loader: file("src/data/videos.yaml", {
    parser: (text) =>
      (parse(text) as Record<string, string>[]).map((v) => ({ ...v, id: slugify(v.title) })),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: isoDate,
      /** The record it's from, as titled in releases.yaml. */
      release: z.string().optional(),
      /** The archive.org item; the site plays `file` from it. */
      archive: z.string(),
      file: z.string(),
      /** Still frame shown before the video plays. */
      still: image(),
      /** WebVTT captions under /public, for videos without lyrics on screen. */
      captions: z.string().startsWith("/").optional(),
      /** One or two plain sentences. */
      note: z.string().optional(),
      credits: z.string().optional(),
      links: z.object({ youtube: z.url(), instagram: z.url() }).partial().optional(),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** What kind of post this is. Shown as a small label in the feed. */
    type: z.enum(["announcement", "audio", "video", "show notes", "note"]),
    /** One line for the feed and RSS. Optional. */
    summary: z.string().optional(),
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .optional(),
    /** Page background: a hex code like "#fdff9e" or a name from src/lib/colors.ts. */
    background: z
      .string()
      .transform((value, ctx) => {
        const hex = resolveColor(value);
        if (!hex) {
          ctx.addIssue({
            code: "custom",
            message: `"${value}" isn't a color I know. Use a hex code like "#fdff9e" or one of: ${Object.keys(namedColors).join(", ")}`,
          });
          return z.NEVER;
        }
        return hex;
      })
      .optional(),
    /** Drafts build locally but never publish. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { shows, releases, videos, posts };
