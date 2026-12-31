// Non-nullability keeps reset values predictable. Validate again at the server.
import { Component, signal } from "@angular/core";
import { FormControl, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "angular-04-review",
  imports: [ReactiveFormsModule],
  templateUrl: "./registration.html",
  styleUrl: "./registration.css",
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
