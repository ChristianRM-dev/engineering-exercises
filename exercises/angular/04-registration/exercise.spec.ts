import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Validate an invitation", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  app.email.setValue("bad");
  app.save();
  expect(app.saved()).toBe("");
  app.email.setValue("ada@example.org");
  app.save();
  expect(app.saved()).toBe("ada@example.org");
});
