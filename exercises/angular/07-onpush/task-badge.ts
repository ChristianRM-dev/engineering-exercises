import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
@Component({
  selector: "task-badge",
  // The badge can skip checks while its input stays the same.
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./task-badge.html",
  styleUrl: "./task-badge.css",
})
export class Badge {
  @Input({ required: true }) task!: { state: string };
}
