// Virtual time makes overlap deterministic. Include completion to catch leaked work.
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./example";
import * as lab from "./example";

import { TestScheduler } from "rxjs/testing";

it("Test overlapping jobs", async () => {
  TestBed.configureTestingModule({
    providers: [...providers],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  new TestScheduler((actual, expected) => expect(actual).toEqual(expected)).run(
    ({ cold, expectObservable }) => {
      const source = cold<string>("a-b---|");
      expectObservable(app.jobs(source, true)).toBe("---a-b|");
      expectObservable(app.jobs(source, false)).toBe("-----b|");
    },
  );
});
