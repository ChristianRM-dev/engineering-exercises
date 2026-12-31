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
const name = slug.slice(3);
const write = (file, text) =>
  writeFileSync(dir + "/" + file, text.trim() + "\n");
write(
  name + ".ts",
  `import {Component} from '@angular/core'

@Component({
  selector:'${id}-review',
  templateUrl:'./${name}.html',
  styleUrl:'./${name}.css'
})
export class Exercise {}`,
);
write(name + ".html", `<h1>${name}</h1>`);
write(name + ".css", ":host { display: block; }");
write(
  "exercise.spec.ts",
  `import {TestBed} from '@angular/core/testing'
import {it,expect} from 'vitest'
import {Exercise} from './${name}'
it('renders the title',()=>{
 const fixture=TestBed.createComponent(Exercise)
 fixture.detectChanges()
 expect(fixture.nativeElement.textContent).toContain('${name}')
})`,
);
write(
  "README.md",
  `# ${name}

## Overview

TODO

## Metadata

- Category — ${category}
- ID — ${id}
- Priority — P1
- Difficulty — Medium

## Review

TODO

## Files

- [Implementation](${name}.ts)
- [Template](${name}.html)
- [Styles](${name}.css)
- [Tests](exercise.spec.ts)

## Follow-up Interview Questions

TODO`,
);
