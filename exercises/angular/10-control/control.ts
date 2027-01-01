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
  // The form writes this initial value through the custom control.
  score = new FormControl(2);
}
