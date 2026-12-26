// Publishes the spec, its parts, and the schemas next to the page so the site reads from one source.
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { readAadVersion } from "./aad-version.js";

copyFileSync(new URL("../aad.md", import.meta.url), new URL("../public/aad.md", import.meta.url));
for (const dir of ["aad", "schemas"]) {
  const from = new URL(`../wiki/${dir}/`, import.meta.url);
  const to = new URL(`../public/${dir}/`, import.meta.url);
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    if (name.endsWith(".md")) copyFileSync(new URL(name, from), new URL(name, to));
  }
}
console.log(`build: public/ ready (AAD ${readAadVersion()})`);
