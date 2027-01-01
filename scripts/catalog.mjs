import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const entries = [];
for (const [, id, title, path, category] of read("README.md").matchAll(
  /^\| ([\w-]+) \| \[([^\]]+)\]\((exercises\/[^)]+\/)\) \| ([\w-]+) \|/gm,
)) {
  const doc = read(path + "README.md");
  const brief = doc
    .split("## Review")[1]
    .split("## Files")[0]
    .trim()
    .replace(/^- /gm, "");
  const file = path + doc.match(/\[Implementation\]\(([^)]+)\)/)[1];
  const module = file.replace(/\.ts$/, "");
  // Generate literal import paths so Angular can bundle each example separately.
  entries.push(
    `{...${JSON.stringify({ id, title, category, file, brief })},load:()=>import('../${module}')}`,
  );
}
if (entries.length < 41) throw Error("Incomplete catalog");
writeFileSync(
  "src/catalog.generated.ts",
  '// Generated from the review notes by scripts/catalog.mjs.\nimport type {Entry} from "./entry";\nexport const catalog: Entry[] = [\n' +
    entries.join(",\n") +
    "\n]\n",
);
