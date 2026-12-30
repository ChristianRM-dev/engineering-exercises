import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

import { Subject } from "rxjs";

it("Debounce product search", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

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
