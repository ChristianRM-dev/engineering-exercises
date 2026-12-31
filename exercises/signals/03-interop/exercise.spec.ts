import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./interop";

it("Bridge search state", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.query.set("ada");
  fixture.detectChanges();
  await new Promise((r) => setTimeout(r, 100));
  expect(app.result()).toBe("ADA");
});
