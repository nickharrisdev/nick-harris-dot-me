// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.nickharris.me",
  // Netlify handles the real (301) redirects in public/_redirects.
  // This one is here so the homepage also works under `npm run dev`.
  redirects: {
    "/": "/music",
  },
});
