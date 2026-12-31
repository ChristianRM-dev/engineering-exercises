import { Component, EventEmitter, Input, Output } from "@angular/core";
@Component({
  selector: "task-row",
  templateUrl: "./task-row.html",
  styleUrl: "./task-row.css",
})
export class Row {
  @Input({ required: true }) name!: string;
  @Output() choose = new EventEmitter<string>();
}
