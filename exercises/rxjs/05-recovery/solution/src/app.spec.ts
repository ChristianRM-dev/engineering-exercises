import { it, expect, vi } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import { firstValueFrom, of } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Recover an order lookup", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  const fail = vi.fn(() => {
    throw Error();
  });
  expect(await firstValueFrom(app.lookup(fail))).toBe("Offline");
  expect(fail).toHaveBeenCalledTimes(3);
  expect(await firstValueFrom(app.lookup(() => of("OK")))).toBe("OK");
});
