import { bootstrapApplication } from "@angular/platform-browser";
import { provideZonelessChangeDetection } from "@angular/core";
import { Tile } from "./tile";
bootstrapApplication(Tile, { providers: [provideZonelessChangeDetection()] });
