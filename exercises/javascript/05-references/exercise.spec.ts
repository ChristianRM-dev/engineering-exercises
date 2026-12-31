import { expect, it } from "vitest";
import * as work from "./references.js";
it("Fix a leaking profile edit", async () => {
  const original = { address: { city: "Quito" }, preferences: {} };
  const draft = work.edit(original, "Lima");
  expect(draft.address.city).toBe("Lima");
  expect(original.address.city).toBe("Quito");
  expect(draft.preferences).toBe(original.preferences);
});
