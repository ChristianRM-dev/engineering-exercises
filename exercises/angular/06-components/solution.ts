// The parent owns selection. A typed output keeps the row independent of its container.
import { Input, Output, EventEmitter } from "@angular/core";
import { Component } from "@angular/core";
import { signal } from "@angular/core";

@Component({
  selector: "task-row",
  template: '<button (click)="choose.emit(name)">{{name}}</button>',
})
export class Row {
  @Input({ required: true }) name!: string;
  @Output() choose = new EventEmitter<string>();
}

@Component({
  selector: "angular-06-solution",
  imports: [Row],
  template: `<h1>Select a task</h1>
    <task-row name="Review" (choose)="selected.set($event)" /> Selected
    {{ selected() }}`,
})
export class Exercise {
  selected = signal("None");
}
