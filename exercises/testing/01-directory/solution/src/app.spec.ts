import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { App, providers } from "./app";
import * as lab from "./app";
import { firstValueFrom } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Test the directory", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(App);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(fixture.nativeElement.textContent).toContain("Loading");
  http.expectOne("/names.json").flush(["Ada"]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  const second = TestBed.createComponent(App);
  http
    .expectOne("/names.json")
    .flush(null, { status: 503, statusText: "Unavailable" });
  second.detectChanges();
  expect(second.nativeElement.textContent).toContain("Offline");
  const result = firstValueFrom(TestBed.inject(lab.Directory).load());
  http.expectOne("/names.json").flush(["Lin"]);
  expect(await result).toEqual(["Lin"]);
  http.verify();
});
