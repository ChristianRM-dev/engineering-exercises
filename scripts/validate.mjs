import { globSync, existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
const read = (file) => readFileSync(file, "utf8");
const ids = new Set();
const index = read("README.md");
const briefs = globSync("exercises/*/*/README.md");
const positions = new Map();
for (const [, id, dir, cat] of index.matchAll(
  /^\| ([\w-]+) \| .*?\]\((exercises\/[^)]+)\/\) \| ([\w-]+) \|/gm,
)) {
  const position = (positions.get(cat) ?? 0) + 1;
  positions.set(cat, position);
  const prefix = String(position).padStart(2, "0");
  if (
    !dir.startsWith("exercises/" + cat + "/" + prefix + "-") ||
    !read(dir + "/README.md").includes("ID — " + id + "\n")
  )
    throw Error("Check catalog order and ID for " + dir);
}
for (const file of briefs) {
  const dir = dirname(file);
  const [, cat, slug] = dir.split("/");
  const doc = read(file);
  const id = doc.match(/^- ID — ([\w-]+)$/m)?.[1];
  if (!id?.startsWith(cat + "-")) throw Error("Invalid ID in " + file);
  if (
    ids.has(id) ||
    !/^\d\d-/.test(slug) ||
    !index.includes("| " + id + " |") ||
    !doc.includes("ID — " + id) ||
    !doc.includes("Category — " + cat) ||
    !/Priority — P[012]/.test(doc) ||
    !/Difficulty — (Easy|Medium|Hard)/.test(doc) ||
    !doc.includes("## Review") ||
    doc.includes("TODO")
  )
    throw Error(file);
  ids.add(id);
  for (const heading of [
    "Overview",
    "Metadata",
    "Files",
    "Follow-up Interview Questions",
  ])
    if (!doc.includes("## " + heading))
      throw Error(file + " missing " + heading);
  const implementation = doc.match(/\[Implementation\]\(([^)]+)\)/)?.[1];
  for (const name of [implementation, "exercise.spec.ts"])
    if (!name || !index.includes("(" + dir + "/" + name + ")"))
      throw Error("Missing link for " + dir + "/" + name);
  for (const source of globSync(dir + "/*.ts")) {
    const code = read(source);
    if (
      code.includes("@Component(") &&
      (!code.includes("templateUrl:") ||
        !code.includes("styleUrl:") ||
        /standalone\s*:/.test(code))
    )
      throw Error(source);
  }
  if (!globSync(dir + "/*.spec.ts").length)
    throw Error("Missing tests for " + id);
}
if (ids.size < 41 || globSync("exercises/**/package.json").length)
  throw Error("Expected one workspace and a complete catalog");
for (const file of ["README.md", ...briefs])
  for (const [, link] of read(file).matchAll(/\]\(([^)]+)\)/g))
    if (
      !link.startsWith("https://") &&
      !existsSync(resolve(dirname(file), link))
    )
      throw Error(file + " " + link);
console.log("Checked " + ids.size + " exercises and local links.");
