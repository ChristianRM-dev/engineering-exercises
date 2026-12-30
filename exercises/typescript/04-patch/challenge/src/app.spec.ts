import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import * as work from "./work";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Product update contracts", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(work.demo().stock).toBe(3);
  expect(work.summary(work.demo())).toEqual({ id: "t", name: "Tea" });
});
