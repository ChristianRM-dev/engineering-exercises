import { provideStore } from "@ngrx/store";
import { it, expect } from "vitest";
import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { App } from "./app";
import { routes } from "./routes";

it("keeps the same navigation while switching exercise and view", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), provideRouter(routes)],
  });
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  const router = TestBed.inject(Router);
  const root = fixture.nativeElement;
  const nav = root.querySelector("nav");
  for (const url of [
    "/signals-01/challenge",
    "/signals-01/solution",
    "/ngrx-02/solution",
    "/ngrx-03/challenge",
    "/ngrx-03/solution",
    "/ngrx-04/solution",
    "/typescript-02/solution",
    "/angular-09/solution/home",
  ]) {
    await router.navigateByUrl(url);
    fixture.detectChanges();
    expect(root.querySelector("nav")).toBe(nav);
    expect(root.querySelector("main h1")).toBeTruthy();
    expect(root.querySelector("#exercise").value).toBe(url.split("/")[1]);
    expect(root.querySelector("code").textContent).toContain(url.split("/")[2]);
  }
});
