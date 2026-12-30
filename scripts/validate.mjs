import { checkFederation } from "./check-federation.mjs";
import { globSync, readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const read = (p) => readFileSync(p, "utf8");
const ids = new Set();
const selected = process.argv[2];
const categories = globSync("exercises/*").map((path) => path.split("/")[1]);
if (selected && selected !== "docs" && !categories.includes(selected))
  throw Error("Unknown category " + selected);
const index = read("README.md");
for (const dir of globSync("exercises/*/*")) {
  const [, cat, slug] = dir.split("/");
  const id = cat + "-" + slug.slice(0, 2);
  const doc = read(dir + "/README.md");
  if (
    ids.has(id) ||
    !index.includes("| " + id + " |") ||
    !doc.includes("ID — " + id) ||
    !doc.includes("Category — " + cat) ||
    !/Priority — P[012]/.test(doc) ||
    !/Difficulty — (Easy|Medium|Hard)/.test(doc) ||
    !doc.includes("Exercise type — ") ||
    !doc.includes("Estimated time — ") ||
    !doc.includes("- [ ]") ||
    !doc.includes("Open Challenge in StackBlitz") ||
    !doc.includes("Open Solution in StackBlitz") ||
    !index.includes("(" + dir + "/challenge/)") ||
    !index.includes("(" + dir + "/solution/)") ||
    !/^\d\d-/.test(slug) ||
    ![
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
    ].every((h) => doc.includes("## " + h))
  )
    throw Error(dir);
  ids.add(id);
  for (const side of ["challenge", "solution"]) {
    const cwd = dir + "/" + side;
    for (const file of [
      "README.md",
      "package.json",
      "package-lock.json",
      "angular.json",
      "src/main.ts",
    ])
      if (!existsSync(cwd + "/" + file)) throw Error(cwd + "/" + file);
    const pkg = JSON.parse(read(cwd + "/package.json"));
    const lock = JSON.parse(read(cwd + "/package-lock.json"));
    if (
      !pkg.scripts.start ||
      !pkg.scripts.test ||
      !pkg.scripts.build ||
      !pkg.scripts.check
    )
      throw Error("Missing command " + cwd);
    for (const [name, version] of Object.entries(pkg.dependencies)) {
      if (
        !/^\d+\.\d+\.\d+$/.test(version) ||
        lock.packages["node_modules/" + name]?.version !== version
      )
        throw Error("Check dependency " + name + " in " + cwd);
    }
    if (selected && selected !== cat) continue;
    for (const command of [
      "ci --no-audit",
      "run check",
      "run build",
      ...(side === "solution" ? ["test"] : []),
    ])
      execFileSync("npm", command.split(" "), { cwd, stdio: "inherit" });
    if (cat === "micro-frontends") checkFederation(cwd);
  }
}
if (ids.size < 40) throw Error("Incomplete catalog");
import { dirname, resolve } from "node:path";
for (const file of ["README.md", ...globSync("exercises/*/*/README.md")])
  for (const [, link] of read(file).matchAll(/\]\(([^)]+)\)/g))
    if (
      !link.startsWith("https://") &&
      !existsSync(resolve(dirname(file), link))
    )
      throw Error(link);

console.log("Validated catalog and local links for", ids.size, "exercises.");
