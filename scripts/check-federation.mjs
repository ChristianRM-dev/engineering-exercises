import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Native Federation can emit a valid build whose import map omits secondary entry points.
export function checkFederation(project) {
  for (const app of ["remote", "shell"]) {
    const root = join(project, "dist", app, "browser");
    const { imports } = JSON.parse(
      readFileSync(join(root, "importmap.json"), "utf8"),
    );
    const manifest = JSON.parse(
      readFileSync(join(root, "remoteEntry.json"), "utf8"),
    );
    if (
      app === "remote" &&
      project.endsWith("solution") &&
      !manifest.exposes.some((entry) => entry.key === "./Tile")
    )
      throw Error("Missing ./Tile in " + root);
    for (const file of globSync(join(root, "*.js"))) {
      const code = readFileSync(file, "utf8");
      for (const [, specifier] of code.matchAll(
        /^import\s+[^;\n]*?from\s+["']((?:@angular\/|rxjs)[^"']*)["']/gm,
      )) {
        if (!imports[specifier])
          throw Error("Unmapped import " + specifier + " in " + file);
      }
    }
  }
}
