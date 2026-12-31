import { expect, it } from "vitest";
import * as work from "./states";
it("Model report states", async () => {
  expect(work.demo()).toBe("1");
  expect(work.render({ kind: "failed", error: "Offline" })).toBe("Offline");
});
