import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { provideStore } from "@ngrx/store";
import { expect, it } from "vitest";
import { App } from "./app";
import { routes } from "./routes";

it("keeps the same navigation while switching exercises", async () => {
  TestBed.configureTestingModule({
    providers: [provideStore(), provideRouter(routes)],
  });
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  const router = TestBed.inject(Router);
  const root = fixture.nativeElement;
  const nav = root.querySelector("nav");
  for (const url of [
    "/angular-04",
    "/signals-01",
    "/ngrx-02",
    "/ngrx-03",
    "/ngrx-04",
    "/typescript-02",
    "/angular-09/home",
  ]) {
    await router.navigateByUrl(url);
    fixture.detectChanges();
    expect(root.querySelector("nav")).toBe(nav);
    expect(root.querySelector("main h1")).toBeTruthy();
    expect(root.querySelector("#exercise").value).toBe(url.split("/")[1]);
    const position = root.querySelector("#exercise").selectedIndex + 1;
    expect(root.querySelector("code").textContent).toContain(
      "/" + String(position).padStart(2, "0") + "-",
    );
  }
});
