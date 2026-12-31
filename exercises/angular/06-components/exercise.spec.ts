import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./components";

it("Select a task", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  fixture.nativeElement.querySelector("button").click();
  expect(app.selected()).toBe("Review");
});
