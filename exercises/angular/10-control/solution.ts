// writeValue updates the view only. Calling change there creates a feedback loop.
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
  writeValue(n: number | null) {
    this.value = n ?? 0;
  }
  registerOnChange(fn: (n: number) => void) {
    this.change = fn;
  }
  registerOnTouched(fn: () => void) {
    this.touch = fn;
  }
  setDisabledState(value: boolean) {
    this.disabled = value;
  }
  increment() {
    if (!this.disabled) {
      this.value++;
      this.change(this.value);
    }
  }
}

@Component({
  selector: "angular-10-solution",
  imports: [Score, ReactiveFormsModule],
  template: `<h1>Build a score control</h1>
    <score-input [formControl]="score" /> Score {{ score.value }}`,
})
export class Exercise {
  score = new FormControl(2);
}
