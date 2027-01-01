import { Injectable, signal } from "@angular/core";
@Injectable()
export class AccessService {
  // Start with reports locked until the user grants access.
  readonly allowed = signal(false);
}
