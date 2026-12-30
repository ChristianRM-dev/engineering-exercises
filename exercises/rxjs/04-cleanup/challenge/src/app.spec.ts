import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Stop polling on destroy", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  vi.useFakeTimers();
  const f = TestBed.createComponent(App);
  vi.advanceTimersByTime(2000);
  expect(f.componentInstance.ticks()).toBe(2);
  f.destroy();
  vi.advanceTimersByTime(2000);
  expect(f.componentInstance.ticks()).toBe(2);
  vi.useRealTimers();
});
