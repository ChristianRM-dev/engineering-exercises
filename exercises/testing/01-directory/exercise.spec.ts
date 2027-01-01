import { DirectoryService } from "./services/directory.service";
// Control HTTP completion explicitly and detect changes after each response. Verify the service independently of DOM rendering.
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { Exercise } from "./directory";

import { firstValueFrom } from "rxjs";

import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
it("Test the directory", async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  fixture.detectChanges();
  const http = TestBed.inject(HttpTestingController);
  expect(fixture.nativeElement.textContent).toContain("Loading");
  http.expectOne("/api/testing-01/users").flush([{ id: 1, name: "Ada" }]);
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain("Ada");
  const second = TestBed.createComponent(Exercise);
  http
    .expectOne("/api/testing-01/users")
    .flush(null, { status: 503, statusText: "Unavailable" });
  second.detectChanges();
  expect(second.nativeElement.textContent).toContain("Offline");
  second.componentInstance.load();
  http.expectOne("/api/testing-01/users").flush([]);
  expect(second.componentInstance.text()).toBe("No users");
  // Read the service from the component that provides it.
  const result = firstValueFrom(
    fixture.debugElement.injector.get(DirectoryService).names(),
  );
  http.expectOne("/api/testing-01/users").flush([{ id: 2, name: "Lin" }]);
  expect(await result).toEqual(["Lin"]);
  http.verify();
});
