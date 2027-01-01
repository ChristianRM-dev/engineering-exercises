import { Component, EventEmitter, Input, Output } from "@angular/core";
@Component({
  selector: "task-row",
  templateUrl: "./task-row.html",
  styleUrl: "./task-row.css",
})
export class Row {
  @Input({ required: true }) name!: string;
  // Let the parent decide what happens when this row is chosen.
  @Output() choose = new EventEmitter<string>();
}
