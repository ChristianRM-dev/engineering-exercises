import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Bridge search state", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.query.set("ada");
  fixture.detectChanges();
  await new Promise((r) => setTimeout(r, 100));
  expect(app.result()).toBe("ADA");
});
