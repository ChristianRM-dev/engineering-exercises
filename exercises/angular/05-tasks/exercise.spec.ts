import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { expect, it } from "vitest";
import { tasksUrl } from "./services/tasks.service";
import { Exercise } from "./tasks";

function setup() {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const fixture = TestBed.createComponent(Exercise);
  const app = fixture.componentInstance;
  const http = TestBed.inject(HttpTestingController);
  http
    .expectOne({ method: "GET", url: tasksUrl })
    .flush([{ id: "1", name: "Review" }]);
  fixture.detectChanges();
  return { app, fixture, http, name: app.form.controls.name };
}

it("validates trimmed names before creating or editing", () => {
  const { app, http, name, fixture } = setup();
  const input = fixture.nativeElement.querySelector("input");
  const submit = fixture.nativeElement.querySelector("button[type=submit]");
  for (const [value, error] of [
    ["   ", "required"],
    [" ab ", "minlength"],
    ["x".repeat(61), "maxlength"],
  ]) {
    input.value = value;
    input.dispatchEvent(new Event("input"));
    submit.click();
    fixture.detectChanges();
    expect(name.hasError(error)).toBe(true);
    expect(
      fixture.nativeElement.querySelector("#name-error").textContent.trim(),
    ).not.toBe("");
  }
  app.edit(app.tasks()[0]);
  name.setValue(" ");
  app.save();
  expect(name.hasError("required")).toBe(true);
  app.cancel();
  expect(app.editingId()).toBeNull();
  expect(name.untouched).toBe(true);
  http.verify();
});

it("creates, edits and deletes by server ID with one form", () => {
  const { app, http, name } = setup();
  name.setValue(" abc ");
  app.save();
  const create = http.expectOne({ method: "POST", url: tasksUrl });
  expect(create.request.body).toEqual({ name: "abc" });
  create.flush({ id: "7", name: "abc" });
  expect(name.value).toBe("");
  app.edit(app.tasks()[1]);
  expect(name.value).toBe("abc");
  const title = "x".repeat(60);
  name.setValue(title);
  app.save();
  const edit = http.expectOne({ method: "PATCH", url: tasksUrl + "/7" });
  expect(edit.request.body).toEqual({ name: title });
  edit.flush({ id: "7", name: title });
  expect(app.editingId()).toBeNull();
  app.remove("1");
  http.expectOne({ method: "DELETE", url: tasksUrl + "/1" }).flush({});
  expect(app.tasks()).toEqual([{ id: "7", name: title }]);
  http.verify();
});

it("keeps the draft and the original row after a failed save", () => {
  const { app, http, name } = setup();
  app.edit(app.tasks()[0]);
  name.setValue("Pack");
  app.save();
  http
    .expectOne(tasksUrl + "/1")
    .flush(null, { status: 500, statusText: "Error" });
  expect(app.error()).toBeTruthy();
  expect(app.pending()).toBe(false);
  expect(app.tasks()[0].name).toBe("Review");
  expect(name.value).toBe("Pack");
  expect(app.editingId()).toBe("1");
  app.save();
  http.expectOne(tasksUrl + "/1").flush({ id: "1", name: "Pack" });
  expect(app.error()).toBe("");
  expect(app.tasks()[0].name).toBe("Pack");
  http.verify();
});
