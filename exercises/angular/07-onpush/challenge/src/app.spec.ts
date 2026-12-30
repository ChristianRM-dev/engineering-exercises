import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Repair an OnPush badge", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const old = app.task;
  fixture.nativeElement.querySelector("button").click();
  fixture.detectChanges();
  expect(old.state).toBe("Draft");
  expect(fixture.nativeElement.textContent).toContain("Approved");
});
