import { Component } from "@angular/core";
import { input, forwardRef } from "@angular/core";
import {
  ReactiveFormsModule,
  FormControl,
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from "@angular/forms";

@Component({
  selector: "score-input",
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Score),
      multi: true,
    },
  ],
  template:
    '<button [disabled]="disabled" (blur)="touch()" (click)="increment()">{{value}}</button>',
})
export class Score implements ControlValueAccessor {
  value = 0;
  disabled = false;
  change = (n: number) => {};
  touch = () => {};
  writeValue(n: number | null) {}
  registerOnChange(fn: (n: number) => void) {}
  registerOnTouched(fn: () => void) {}
  setDisabledState(value: boolean) {}
  increment() {
    if (!this.disabled) {
      this.value++;
      this.change(this.value);
    }
  }
}
export const providers: Array<
  | import("@angular/core").Provider
  | import("@angular/core").EnvironmentProviders
> = [];
@Component({
  selector: "lab-root",
  imports: [Score, ReactiveFormsModule],
  template: `<h1>Build a score control</h1>
    <score-input [formControl]="score" /> Score {{ score.value }}`,
})
export class App {
  // TODO A review form needs a reusable score input. Implement ControlValueAccessor including programmatic writes, touched and disabled state. Start at 2. A click emits 3, blur marks touched and disabled clicks do nothing.
  score = new FormControl(2);
}
