// Publish a compact snapshot without modifying the working tree or main.
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const env = {
  ...process.env,
  GIT_INDEX_FILE: join(mkdtempSync(join(tmpdir(), "exercise-index-")), "index"),
};
function git(...args) {
  return execFileSync("git", args, { env, encoding: "utf8" }).trim();
}
const ref = "refs/heads/stackblitz";
const previous = git("ls-remote", "origin", ref).split(/\s/)[0];
if (previous) git("fetch", "origin", ref);
const files = git("ls-tree", "-r", "HEAD")
  .split("\n")
  .filter((line) => {
    const path = line.split("\t")[1];
    if (path.startsWith("exercises/"))
      return path.includes("/src/") || path.endsWith("/README.md");
    return /^(src\/|public\/|scripts\/catalog\.mjs$|README.md$|package(-lock)?\.json$|angular.json$|tsconfig.*\.json$|\.stackblitzrc$)/.test(
      path,
    );
  });
execFileSync("git", ["update-index", "--index-info"], {
  env,
  input: files.join("\n") + "\n",
});
const tree = git("write-tree");
if (!previous || git("rev-parse", previous + "^{tree}") !== tree) {
  const commit = git(
    "commit-tree",
    tree,
    ...(previous ? ["-p", previous] : []),
    "-m",
    "Preview " + git("rev-parse", "--short", "HEAD"),
  );
  git("push", "origin", commit + ":" + ref);
}
