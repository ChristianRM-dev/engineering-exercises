import { provideStore } from "@ngrx/store";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter, withHashLocation } from "@angular/router";
import { App } from "./app";
import { routes } from "./routes";

bootstrapApplication(App, {
  providers: [
    provideStore(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation()),
  ],
}).catch(console.error);
