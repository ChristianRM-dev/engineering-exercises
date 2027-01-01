import { Component, signal } from "@angular/core";

import { Row } from "./task-row";
@Component({
  selector: "angular-06-review",
  imports: [Row],
  templateUrl: "./components.html",
  styleUrl: "./components.css",
})
export class Exercise {
  // The parent keeps the selection across all rows.
  selected = signal("None");
}
