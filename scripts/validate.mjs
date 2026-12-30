import { globSync, existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
const read = (file) => readFileSync(file, "utf8");
const ids = new Set();
const index = read("README.md");
const briefs = globSync("exercises/*/*/README.md");
for (const file of briefs) {
  const dir = dirname(file);
  const [, cat, slug] = dir.split("/");
  const id = cat + "-" + slug.slice(0, 2);
  const doc = read(file);
  if (
    ids.has(id) ||
    !/^\d\d-/.test(slug) ||
    !index.includes("| " + id + " |") ||
    !doc.includes("ID — " + id) ||
    !doc.includes("Category — " + cat) ||
    !/Priority — P[012]/.test(doc) ||
    !/Difficulty — (Easy|Medium|Hard)/.test(doc) ||
    !doc.includes("- [ ]") ||
    doc.includes("TODO")
  )
    throw Error(file);
  ids.add(id);
  for (const heading of [
    "Overview",
    "Metadata",
    "Challenge",
    "Requirements",
    "Expected Behavior",
    "Constraints",
    "Acceptance Criteria",
    "Hints",
    "Playground",
    "Follow-up Interview Questions",
  ])
    if (!doc.includes("## " + heading))
      throw Error(file + " missing " + heading);
  const ext =
    cat === "testing" ? ".spec.ts" : cat === "javascript" ? ".js" : ".ts";
  for (const side of ["challenge", "solution"])
    if (!index.includes("(" + dir + "/" + side + ext + ")"))
      throw Error("Missing link for " + dir + "/" + side);
  if (!globSync(dir + "/*.spec.ts").length)
    throw Error("Missing tests for " + id);
}
if (ids.size < 40 || globSync("exercises/**/package.json").length)
  throw Error("Expected one workspace and a complete catalog");
for (const file of ["README.md", ...briefs])
  for (const [, link] of read(file).matchAll(/\]\(([^)]+)\)/g))
    if (
      !link.startsWith("https://") &&
      !existsSync(resolve(dirname(file), link))
    )
      throw Error(file + " " + link);
console.log("Checked " + ids.size + " exercises and local links.");
