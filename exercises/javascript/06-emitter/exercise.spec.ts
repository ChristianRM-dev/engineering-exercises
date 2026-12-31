import { expect, it, vi } from "vitest";
import * as work from "./emitter.js";
it("Build a notification channel", async () => {
  const c = work.channel(),
    fn = vi.fn();
  const off = c.subscribe(fn);
  c.subscribe(fn);
  c.emit(1);
  off();
  off();
  c.emit(2);
  expect(fn.mock.calls).toEqual([[1], [1], [2]]);
});
