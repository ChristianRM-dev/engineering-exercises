import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./dashboard";

import { firstValueFrom, of, Subject } from "rxjs";

it("Combine dashboard requests", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  expect(await firstValueFrom(app.total(of(1, 2), of(10), false))).toBe(12);
  const a = new Subject<number>();
  const seen: unknown[] = [];
  app.total(a, of(10), true).subscribe((x) => seen.push(x));
  a.next(1);
  a.next(2);
  expect(seen).toEqual([11, 12]);
});
