import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./onpush";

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
