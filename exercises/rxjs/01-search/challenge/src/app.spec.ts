import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import { Subject } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Debounce product search", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  vi.useFakeTimers();
  const q = new Subject<string>();
  const seen: unknown[] = [];
  app.search(q).subscribe((x) => seen.push(x));
  q.next("a");
  q.next("ad");
  await vi.advanceTimersByTimeAsync(349);
  expect(seen).toEqual([]);
  await vi.advanceTimersByTimeAsync(1);
  expect(seen).toEqual(["AD"]);
  vi.useRealTimers();
});
