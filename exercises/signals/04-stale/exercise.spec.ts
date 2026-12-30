import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Repair stale totals", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const original = app.rows();
  app.add();
  app.add();
  expect(original).toEqual([]);
  expect(app.count()).toBe(2);
});
