import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./stale";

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
