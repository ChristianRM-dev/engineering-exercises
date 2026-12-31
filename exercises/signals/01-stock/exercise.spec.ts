import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./stock";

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
