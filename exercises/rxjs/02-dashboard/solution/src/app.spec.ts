import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import { firstValueFrom, of, Subject } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Combine dashboard requests", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(await firstValueFrom(app.total(of(1, 2), of(10), false))).toBe(12);
  const a = new Subject<number>();
  const seen: unknown[] = [];
  app.total(a, of(10), true).subscribe((x) => seen.push(x));
  a.next(1);
  a.next(2);
  expect(seen).toEqual([11, 12]);
});
