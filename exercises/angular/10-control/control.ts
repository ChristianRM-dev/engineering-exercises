// writeValue updates the view only. Calling change there creates a feedback loop.
import { Component } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";

import { Score } from "./score-input";
@Component({
  selector: "angular-10-review",
  imports: [Score, ReactiveFormsModule],
  templateUrl: "./control.html",
  styleUrl: "./control.css",
})
export class Exercise {
  score = new FormControl(2);
}
