import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter, withHashLocation } from "@angular/router";
import { provideStore } from "@ngrx/store";
import { identify } from "../exercises/angular/08-interceptor/directory.interceptor";
import { App } from "./app";
import { routes } from "./routes";

bootstrapApplication(App, {
  providers: [
    // Register HTTP once for all exercise routes.
    provideHttpClient(withInterceptors([identify])),
    provideStore(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation()),
  ],
}).catch(console.error);
