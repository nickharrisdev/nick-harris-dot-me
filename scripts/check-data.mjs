// Runs before `astro build`. Astro logs a YAML syntax error in a data file but keeps
// building (with stale or empty data), so a typo could deploy a broken page.
// This fails the build instead and names the file and line.
import { readFileSync } from "node:fs";
import { parseDocument } from "yaml";

const files = ["src/data/shows.yaml", "src/data/releases.yaml"];
let failed = false;
for (const file of files) {
  const doc = parseDocument(readFileSync(file, "utf8"));
  for (const error of doc.errors) {
    console.error(`${file}: ${error.message}`);
    failed = true;
  }
}
if (failed) process.exit(1);
