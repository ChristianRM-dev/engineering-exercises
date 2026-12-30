import { bootstrapApplication } from "@angular/platform-browser";
import { provideZonelessChangeDetection } from "@angular/core";
import { App, providers } from "./app";
bootstrapApplication(App, {
  providers: [provideZonelessChangeDetection(), ...providers],
});
