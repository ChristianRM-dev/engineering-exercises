import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Filter inventory", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  expect(app.rows()[0].name).toBe("Tea");
  app.stock.set(true);
  expect(app.rows()).toHaveLength(1);
});
