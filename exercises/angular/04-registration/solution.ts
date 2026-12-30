// Non-nullability keeps reset values predictable. Validate again at the server.
import { Component } from "@angular/core";
import { signal } from "@angular/core";
import { ReactiveFormsModule, Validators, FormControl } from "@angular/forms";

@Component({
  selector: "angular-04-solution",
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
export class Exercise {
  email = new FormControl("", {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  saved = signal("");
  save() {
    this.email.markAsTouched();
    if (this.email.valid) this.saved.set(this.email.value);
  }
}
