// Virtual time makes overlap deterministic. Include completion to catch leaked work.
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./marble";

import { TestScheduler } from "rxjs/testing";

it("Test overlapping jobs", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  new TestScheduler((actual, expected) => expect(actual).toEqual(expected)).run(
    ({ cold, expectObservable }) => {
      // b arrives before a finishes, so switchMap drops a.
      const source = cold<string>("a-b---|");
      expectObservable(app.jobs(source, true)).toBe("---a-b|");
      expectObservable(app.jobs(source, false)).toBe("-----b|");
    },
  );
});
