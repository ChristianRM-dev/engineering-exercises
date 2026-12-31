import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./signal-store";

it("SignalStore order queue", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.add("A");
  app.add("A");
  expect(app.count()).toBe(1);
});
