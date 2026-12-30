import { mkdirSync, writeFileSync, globSync } from "node:fs";
const [category, slug] = process.argv.slice(2);
if (
  !["angular", "signals", "rxjs", "ngrx", "micro-frontends"].includes(
    category,
  ) ||
  !/^\d\d-[a-z0-9-]+$/.test(slug)
)
  throw Error("Use node scripts/new.mjs angular 11-example");
const id = category + "-" + slug.slice(0, 2);
if (globSync("exercises/" + category + "/" + slug.slice(0, 2) + "-*").length)
  throw Error("ID already in use");
const dir = "exercises/" + category + "/" + slug;
mkdirSync(dir);
for (const side of ["challenge", "solution"])
  writeFileSync(
    dir + "/" + side + ".ts",
    `import {Component} from '@angular/core'

@Component({selector:'${id}-${side}',template:'<h1>${slug}</h1>'})
export class Exercise {
  // TODO Implement the ${side}.
}
`,
  );
writeFileSync(
  dir + "/exercise.spec.ts",
  `import {it,expect} from 'vitest'
import {TestBed} from '@angular/core/testing'
import {Exercise} from './solution'
it('renders the exercise',()=>{const fixture=TestBed.createComponent(Exercise);fixture.detectChanges();expect(fixture.nativeElement.querySelector('h1')).toBeTruthy()})
`,
);
writeFileSync(
  dir + "/README.md",
  "# " +
    slug +
    "\n\n" +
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
      .map(
        (h) =>
          "## " +
          h +
          "\n\n" +
          (h === "Metadata"
            ? "- ID — " + id + "\n- Category — " + category + "\n"
            : "") +
          "TODO\n",
      )
      .join("\n"),
);
