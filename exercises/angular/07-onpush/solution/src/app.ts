import { Input } from "@angular/core";
import { Component } from "@angular/core";
import { ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "task-badge",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: "{{task.state}}",
})
export class Badge {
  @Input({ required: true }) task!: { state: string };
}
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [Badge],
  template: `<h1>Repair an OnPush badge</h1>
    <task-badge [task]="task" /><button (click)="approve()">Approve</button>`,
})
export class App {
  task = { state: "Draft" };
  approve() {
    this.task = { ...this.task, state: "Approved" };
  }
}
