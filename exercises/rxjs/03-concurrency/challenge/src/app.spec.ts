import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import { of } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Choose a flattening operator", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  vi.useFakeTimers();
  for (const mode of ["latest", "parallel", "ordered", "ignore"] as const) {
    const seen: unknown[] = [];
    app.jobs(mode).subscribe((x) => seen.push(x));
    await vi.runAllTimersAsync();
    expect(seen).toEqual(
      { latest: [2], parallel: [2, 1], ordered: [1, 2], ignore: [1] }[mode],
    );
  }
  vi.useRealTimers();
});
