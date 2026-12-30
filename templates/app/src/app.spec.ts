import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App } from "./app";
it("renders the heading", () => {
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector("h1")).toBeTruthy();
});
