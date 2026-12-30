import "@angular/compiler";
import { TestBed } from "@angular/core/testing";
import {
  BrowserTestingModule,
  platformBrowserTesting,
} from "@angular/platform-browser/testing";
import { provideZonelessChangeDetection } from "@angular/core";
import { beforeEach, afterEach } from "vitest";
TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection()],
  });
});
afterEach(() => {
  TestBed.resetTestingModule();
});
