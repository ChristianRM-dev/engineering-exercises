import { expect, it, vi } from "vitest";
import * as work from "./debounce.js";
it("Debounce autosave", async () => {
  vi.useFakeTimers();
  const fn = vi.fn();
  const save = work.debounce(fn, 20);
  save("a");
  save("b");
  vi.advanceTimersByTime(19);
  expect(fn).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(fn).toHaveBeenCalledExactlyOnceWith("b");
  vi.useRealTimers();
});
