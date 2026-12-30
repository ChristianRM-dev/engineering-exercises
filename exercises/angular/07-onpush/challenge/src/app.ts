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
  // TODO A task badge stays stale after approval. Keep OnPush and repair the parent update without manual change detection. Click Approve once. The child changes from Draft to Approved and the old object stays unchanged.
  task = { state: "Draft" };
  approve() {
    this.task.state = "Approved";
  }
}
