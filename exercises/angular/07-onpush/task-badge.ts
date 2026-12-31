import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
@Component({
  selector: "task-badge",
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./task-badge.html",
  styleUrl: "./task-badge.css",
})
export class Badge {
  @Input({ required: true }) task!: { state: string };
}
