import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise } from "./solution";

it("Repair an OnPush badge", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const old = app.task;
  fixture.nativeElement.querySelector("button").click();
  fixture.detectChanges();
  expect(old.state).toBe("Draft");
  expect(fixture.nativeElement.textContent).toContain("Approved");
});
