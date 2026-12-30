import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Cart totals", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  expect(app.total()).toBe(450);
  app.change("Tea", -2);
  expect(app.count()).toBe(2);
  expect(app.total()).toBe(200);
});
