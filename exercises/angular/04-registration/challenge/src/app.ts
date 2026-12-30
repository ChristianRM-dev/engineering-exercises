import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { ReactiveFormsModule, FormControl } from "@angular/forms";

export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [ReactiveFormsModule],
  template: `<h1>Validate an invitation</h1>
    <form (ngSubmit)="save()">
      <input aria-label="Email" [formControl]="email" /><button>Invite</button>
      @if (email.touched && email.invalid) {
        Enter a valid email
      }
    </form>
    {{ saved() }}`,
})
export class App {
  // TODO An admin invites a colleague. Use a non-nullable reactive email control and show feedback after touch. Block malformed addresses. Submitting ada@example.org displays that address.
  email = new FormControl("");
  saved = signal("");
  save() {}
}
