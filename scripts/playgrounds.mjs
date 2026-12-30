import { execFileSync } from "node:child_process";
import { globSync, readFileSync, writeFileSync } from "node:fs";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const origin = git("remote", "get-url", "origin");
const repo = origin.match(
  /^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+?)(?:\.git)?$/,
)?.[1];
const branch = git("branch", "--show-current");
if (!repo || !branch)
  throw Error("Use a GitHub origin and a checked-out branch.");
const api = "https://api.github.com/repos/" + repo;
const metadata = await fetch(api);
if (!metadata.ok || (await metadata.json()).private)
  throw Error("A public repository is required.");
const response = await fetch(
  api + "/git/trees/" + encodeURIComponent(branch) + "?recursive=1",
);
if (!response.ok) throw Error("Publish this branch before generating links.");
const tree = await response.json();
const files = new Set(tree.tree.map((item) => item.path));
const changes = [];
for (const path of globSync("exercises/*/*/README.md")) {
  if (path.startsWith("exercises/micro-frontends/")) continue;
  let doc = readFileSync(path, "utf8");
  for (const side of ["Challenge", "Solution"]) {
    const dir = path.slice(0, -9) + side.toLowerCase();
    for (const file of ["package.json", "package-lock.json", "src/main.ts"])
      if (!files.has(dir + "/" + file))
        throw Error("Missing published file in " + dir);
    const link =
      "https://stackblitz.com/github/" + repo + "/tree/" + branch + "/" + dir;
    const label = "Open " + side + " in StackBlitz";
    doc = doc.replace(
      new RegExp("^- \\[?" + label + ".*$", "m"),
      "- [" + label + "](" + link + ")",
    );
  }
  changes.push([path, doc]);
}
for (const [path, doc] of changes) writeFileSync(path, doc);
