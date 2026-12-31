import { Injectable, signal } from "@angular/core";
@Injectable()
export class AccessService {
  readonly allowed = signal(false);
}
