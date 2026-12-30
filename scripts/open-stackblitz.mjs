// Generate a self-contained launcher using the StackBlitz POST API.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const files = execFileSync("git", ["ls-files"], { encoding: "utf8" })
  .trim()
  .split("\n");
const fields = {
  "project[template]": "node",
  "project[title]": "Engineering Exercises",
  "project[description]":
    "40 frontend interview exercises. Choose a topic and a challenge or solution in the preview.",
};
for (const path of files) {
  if (
    !/^(src\/|public\/|scripts\/catalog\.mjs$|README.md$|package(-lock)?\.json$|angular.json$|tsconfig.*\.json$|\.stackblitzrc$|exercises\/[^/]+\/[^/]+\/(?:README.md|(?:challenge|solution)\/(?:src\/.*|README.md))$)/.test(
      path,
    )
  )
    continue;
  fields["project[files][" + path + "]"] = readFileSync(path, "utf8");
}
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
writeFileSync(
  "Open-StackBlitz.html",
  '<!doctype html><meta charset=utf-8><title>Engineering Exercises</title><form method="post" action="https://stackblitz.com/run?file=exercises/angular/01-fetch-and-render/challenge/src/app.ts"><button>Open all 40 exercises in StackBlitz</button>' +
    Object.entries(fields)
      .map(
        ([key, val]) =>
          '<textarea hidden name="' +
          escape(key) +
          '">' +
          escape(val) +
          "</textarea>",
      )
      .join("") +
    "</form>",
);
