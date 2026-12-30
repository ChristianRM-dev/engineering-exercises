import { it, expect } from "vitest";
import * as work from "./solution";
it("Project a table column", async () => {
  expect(work.demo()).toEqual([2, 2]);
  expect(work.pluck([] as { id: number }[], "id")).toEqual([]);
});
