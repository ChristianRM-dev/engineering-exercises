import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import { TestScheduler } from "rxjs/testing";
import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Test overlapping jobs", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  new TestScheduler((actual, expected) => expect(actual).toEqual(expected)).run(
    ({ cold, expectObservable }) => {
      const source = cold<string>("a-b---|");
      expectObservable(app.jobs(source, true)).toBe("---a-b|");
      expectObservable(app.jobs(source, false)).toBe("-----b|");
    },
  );
});
