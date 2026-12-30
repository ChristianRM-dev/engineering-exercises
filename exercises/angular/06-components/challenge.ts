import { Input, Output, EventEmitter } from "@angular/core";
import { Component } from "@angular/core";
import { signal, input } from "@angular/core";

@Component({
  selector: "task-row",
  template: '<button (click)="choose.emit(name)">{{name}}</button>',
})
export class Row {
  @Input({ required: true }) name!: string;
  @Output() choose = new EventEmitter<string>();
}

@Component({
  selector: "angular-06-challenge",
  imports: [Row],
  template: `<h1>Select a task</h1>
    <task-row name="Review" /> Selected {{ selected() }}`,
})
export class Exercise {
  // TODO A reusable row reports the selected task to its parent. Pass Review down as a required input and handle a typed selection event. Clicking Review updates the parent selection from None to Review.
  selected = signal("None");
}
