import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideZonelessChangeDetection } from "@angular/core";
import { identify } from "../exercises/angular/08-interceptor/directory.interceptor";

export default [
  provideZonelessChangeDetection(),
  provideHttpClient(withInterceptors([identify])),
];
