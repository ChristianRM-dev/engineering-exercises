import { Component } from "@angular/core";

import { Badge } from "./task-badge";
@Component({
  selector: "angular-07-review",
  imports: [Badge],
  templateUrl: "./onpush.html",
  styleUrl: "./onpush.css",
})
export class Exercise {
  task = { state: "Draft" };
  approve() {
    // A new reference makes the change visible to the OnPush child.
    this.task = { ...this.task, state: "Approved" };
  }
}
