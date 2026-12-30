import { cpSync, mkdirSync, writeFileSync } from "node:fs";
const [category, slug] = process.argv.slice(2);
if (!/^[a-z][a-z-]*$/.test(category || "") || !/^\d\d-[a-z0-9-]+$/.test(slug))
  throw Error("Use node scripts/new.mjs angular 11-example");
const dir = "exercises/" + category + "/" + slug;
mkdirSync("exercises/" + category, { recursive: true });
mkdirSync(dir);
for (const side of ["challenge", "solution"]) {
  cpSync("templates/app", dir + "/" + side, {
    recursive: true,
    filter: (p) =>
      !["node_modules", ".angular", "dist"].includes(p.split("/").pop()),
  });
  writeFileSync(
    dir + "/" + side + "/README.md",
    "# " + slug + "\n\nTODO Write " + side + " notes.\n",
  );
}
writeFileSync(
  dir + "/README.md",
  [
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
  ]
    .map((h) => "## " + h + "\n\nTODO\n")
    .join("\n"),
);
