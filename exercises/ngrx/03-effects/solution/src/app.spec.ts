import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Load users with Effects", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  app.load();
  expect(app.status()).toBe("Loading");
  http.expectOne("/names.json").error(new ProgressEvent("error"));
  expect(app.status()).toBe("Offline");
  app.load();
  http.expectOne("/names.json").flush(["Ada"]);
  expect(app.status()).toBe("Ada");
});
