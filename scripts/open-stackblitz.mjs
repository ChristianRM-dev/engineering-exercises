// Generate a self-contained launcher using the StackBlitz POST API.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const files = execFileSync("git", ["ls-files"], { encoding: "utf8" })
  .trim()
  .split("\n")
  .filter((path) =>
    /^(src\/|proxy.conf.json$|docs\/authoring.md$|scripts\/.*\.cjs$|exercises\/|scripts\/(catalog|validate)\.mjs$|README.md$|package(-lock)?\.json$|angular.json$|tsconfig.*\.json$|vitest.config.ts$|\.stackblitzrc$)/.test(
      path,
    ),
  );
const fields = {
  "project[template]": "node",
  "project[title]": "Engineering Exercises",
  "project[description]":
    "Choose a topic and review one of 39 frontend examples.",
};
for (const path of files) {
  fields["project[files][" + path + "]"] = readFileSync(path, "utf8");
}
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
writeFileSync(
  "Open-StackBlitz.html",
  '<!doctype html><meta charset=utf-8><title>Engineering Exercises</title><form method="post" action="https://stackblitz.com/run?file=exercises/angular/01-fetch-and-render/fetch-and-render.ts"><button>Open all 39 exercises in StackBlitz</button>' +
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
