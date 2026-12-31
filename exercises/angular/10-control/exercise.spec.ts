import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./control";

it("Build a score control", async () => {
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();

  const button = fixture.nativeElement.querySelector("button");
  button.click();
  expect(app.score.value).toBe(3);
  button.dispatchEvent(new Event("blur"));
  expect(app.score.touched).toBe(true);
  app.score.disable();
  fixture.detectChanges();
  button.click();
  expect(app.score.value).toBe(3);
});
