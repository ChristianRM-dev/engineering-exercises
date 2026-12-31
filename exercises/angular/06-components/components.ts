// The parent owns selection. A typed output keeps the row independent of its container.
import { Component, signal } from "@angular/core";

import { Row } from "./task-row";
@Component({
  selector: "angular-06-review",
  imports: [Row],
  templateUrl: "./components.html",
  styleUrl: "./components.css",
})
export class Exercise {
  selected = signal("None");
}
