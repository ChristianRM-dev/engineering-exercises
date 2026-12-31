// OnPush compares input identity. A new object makes the changed input visible.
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
    this.task = { ...this.task, state: "Approved" };
  }
}
