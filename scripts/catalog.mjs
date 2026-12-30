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
    .replace(/^- /gm, "");
  const suffix =
    category === "javascript"
      ? ".js"
      : category === "testing"
        ? ".spec.ts"
        : ".ts";
  const loader = (side) => {
    const name = category === "testing" ? "example" : side;
    const file = path + name + (suffix === ".js" ? ".js" : "");
    return `${side}:()=>import('../${file}')`;
  };
  entries.push(
    `{...${JSON.stringify({ id, title, path, category, suffix, brief })},${loader("challenge")},${loader("solution")}}`,
  );
}
if (entries.length < 40) throw Error("Incomplete exercise catalog");
writeFileSync(
  "src/catalog.generated.ts",
  '// Generated from README files by scripts/catalog.mjs.\nimport type {Entry} from "./entry";\nexport const catalog: Entry[] = [\n' +
    entries.join(",\n") +
    "\n]\n",
);
