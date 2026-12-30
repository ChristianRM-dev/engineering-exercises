import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Stop polling on destroy", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  vi.useFakeTimers();
  const f = TestBed.createComponent(Exercise);
  vi.advanceTimersByTime(2000);
  expect(f.componentInstance.ticks()).toBe(2);
  f.destroy();
  vi.advanceTimersByTime(2000);
  expect(f.componentInstance.ticks()).toBe(2);
  vi.useRealTimers();
});
