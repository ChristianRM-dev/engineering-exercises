import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import * as work from "./work.js";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Build a notification channel", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const c = work.channel(),
    fn = vi.fn();
  const off = c.subscribe(fn);
  c.subscribe(fn);
  c.emit(1);
  off();
  off();
  c.emit(2);
  expect(fn.mock.calls).toEqual([[1], [1], [2]]);
});
