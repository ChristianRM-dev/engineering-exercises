import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { tasksUrl } from "./services/tasks.service";
import { Exercise } from "./tasks";
it("applies confirmed changes by server ID and handles failures", () => {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const app = TestBed.createComponent(Exercise).componentInstance;
  const http = TestBed.inject(HttpTestingController);
  const url = tasksUrl;
  http.expectOne({ method: "GET", url }).flush([{ id: "1", name: "Review" }]);
  app.add(" ");
  http.expectNone(url);
  app.add(" Ship ");
  const create = http.expectOne({ method: "POST", url });
  expect(create.request.body).toEqual({ name: "Ship" });
  create.flush({ id: "7", name: "Ship" });
  app.remove("1");
  http.expectOne({ method: "DELETE", url: url + "/1" }).flush({});
  app.rename("7", "Pack");
  const edit = http.expectOne({ method: "PATCH", url: url + "/7" });
  expect(edit.request.body).toEqual({ name: "Pack" });
  edit.flush({ id: "7", name: "Pack" });
  app.remove("7");
  http.expectOne(url + "/7").flush(null, { status: 500, statusText: "Error" });
  expect(app.error()).toBeTruthy();
  expect(app.pending()).toBe(false);
  expect(app.tasks()).toEqual([{ id: "7", name: "Pack" }]);
  http.verify();
});
