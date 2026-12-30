import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Stock counter", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.pick();
  app.pick();
  app.pick();
  expect(app.count()).toBe(0);
  expect(app.status()).toBe("Sold out");
});
