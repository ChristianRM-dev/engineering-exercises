import { readFileSync, writeFileSync } from "node:fs";
const read = (p) => readFileSync(p, "utf8");
const entries = [];
for (const [, id, title, path, category] of read("README.md").matchAll(
  /^\| ([\w-]+) \| \[([^\]]+)\]\((exercises\/[^)]+\/)\) \| ([\w-]+) \|/gm,
)) {
  const brief = read(path + "README.md")
    .split("## Requirements")[1]
    .split("## Expected Behavior")[0]
    .trim()
    .replace(/^- /gm, "")
    .replaceAll("`", "");
  const file =
    { javascript: "work.js", typescript: "work.ts", testing: "app.spec.ts" }[
      category
    ] ?? "app.ts";
  const loader = (side) => `()=>import('../${path}${side}/src/app')`;
  const tile = (side) => `()=>import('../${path}${side}/src/tile')`;
  const tiles =
    category === "micro-frontends"
      ? `,tiles:{challenge:${tile("challenge")},solution:${tile("solution")}}`
      : "";
  entries.push(
    `{...${JSON.stringify({ id, title, path, category, file, brief })},challenge:${loader("challenge")},solution:${loader("solution")}${tiles}}`,
  );
}
if (entries.length < 40) throw Error("Incomplete exercise catalog");
writeFileSync(
  "src/catalog.generated.ts",
  "// Generated from the README index by scripts/catalog.mjs.\nexport const catalog = [\n" +
    entries.join(",\n") +
    "\n]\n",
);
