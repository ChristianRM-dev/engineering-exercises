import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import * as work from "./work";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Validate user payloads", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(work.demo()).toBe(true);
  expect(work.isUser(null)).toBe(false);
  expect(work.isUser({ id: "1", name: "Ada" })).toBe(false);
});
