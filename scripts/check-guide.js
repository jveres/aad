// Fails when the core (aad.md) and its parts (wiki/aad/*.md) do not fit together:
// a relative link or fragment that resolves to nothing in the installed layout, a
// part section without its heading, reminder, and link in the core, a core section
// that links to its moved text but still holds a long text, or a part that the
// README or the site does not install.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const names = (dir) => readdirSync(new URL(dir, root)).filter((name) => name.endsWith(".md"));
const parts = names("wiki/aad/");

/** The guide as an adopting project installs it. */
const files = new Map([
  ["wiki/aad.md", read("aad.md")],
  ...parts.map((name) => [`wiki/aad/${name}`, read(`wiki/aad/${name}`)]),
  ...names("wiki/schemas/").map((name) => [`wiki/schemas/${name}`, read(`wiki/schemas/${name}`)]),
]);

/** The most bytes of a core section whose text is in a part. */
const REMINDER_LIMIT = 500;

const errors = [];
const slug = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/ /g, "-");
const prose = (text) => text.replace(/^```[\s\S]*?^```/gm, "");

/** Each section's text below its heading, by the heading's slug. */
const sections = (text) =>
  new Map(
    prose(text)
      .split(/^(?=#{1,6} )/m)
      .filter((each) => each.startsWith("#"))
      .map((each) => {
        const end = each.indexOf("\n");
        return [slug(each.slice(0, end).replace(/^#+ /, "")), each.slice(end).trim()];
      }),
  );
const anchors = new Map([...files].map(([path, text]) => [path, sections(text)]));

for (const [path, text] of files) {
  for (const [, link] of prose(text).matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/.test(link)) continue;
    const [target, fragment] = link.split("#");
    const file = target === "" ? path : posix.join(posix.dirname(path), target);
    if (!anchors.has(file)) errors.push(`${path}: ${link} names no installed file`);
    else if (fragment && !anchors.get(file).has(fragment))
      errors.push(`${path}: ${link} matches no heading`);
  }
}

const core = anchors.get("wiki/aad.md");
for (const name of parts) {
  const [, ...moved] = anchors.get(`wiki/aad/${name}`).keys();
  for (const heading of moved) {
    const reminder = core.get(heading);
    if (reminder === undefined) errors.push(`aad.md: no heading #${heading} for wiki/aad/${name}`);
    else if (!reminder.includes(`](aad/${name}#${heading})`))
      errors.push(`aad.md: #${heading} does not link to its text in wiki/aad/${name}`);
    else if (Buffer.byteLength(reminder) > REMINDER_LIMIT)
      errors.push(`aad.md: #${heading} holds more than a reminder of wiki/aad/${name}`);
  }
  for (const path of ["README.md", "src/content.ts", "src/main.ts"]) {
    const list = /for f in ([^;]*); do curl [^;]*\/wiki\/aad\/\$f/.exec(read(path))?.[1] ?? "";
    if (!list.split(" ").includes(name)) errors.push(`${path}: does not install wiki/aad/${name}`);
  }
}
if (!existsSync(new URL("wiki/aad/", root)) || parts.length === 0) errors.push("no parts found");

if (errors.length > 0) {
  for (const error of errors) console.error(`guide: ${error}`);
  process.exit(1);
}
console.log(`guide: ${parts.length} parts fit the core, links verified in ${files.size} files`);
