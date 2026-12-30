// Control HTTP completion explicitly and detect changes after each response. Verify the service independently of DOM rendering.
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Exercise, providers } from "./example";
import * as lab from "./example";
import { firstValueFrom } from "rxjs";

import {
  provideHttpClientTesting,
  HttpTestingController,
} from "@angular/common/http/testing";
it("Test the directory", async () => {
  TestBed.configureTestingModule({
    providers: [...providers, provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(fixture.nativeElement.textContent).toContain("Loading");
  http.expectOne("/names.json").flush(["Ada"]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  const second = TestBed.createComponent(Exercise);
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
