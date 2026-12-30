import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

import { of } from "rxjs";

it("Choose a flattening operator", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  vi.useFakeTimers();
  for (const mode of ["latest", "parallel", "ordered", "ignore"] as const) {
    const seen: unknown[] = [];
    app.jobs(mode).subscribe((x) => seen.push(x));
    await vi.runAllTimersAsync();
    expect(seen).toEqual(
      { latest: [2], parallel: [2, 1], ordered: [1, 2], ignore: [1] }[mode],
    );
  }
  vi.useRealTimers();
});
