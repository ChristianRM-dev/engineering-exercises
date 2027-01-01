import { Component, forwardRef } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
@Component({
  selector: "score-input",
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Score),
      multi: true,
    },
  ],
  templateUrl: "./score-input.html",
  styleUrl: "./score-input.css",
})
export class Score implements ControlValueAccessor {
  value = 0;
  disabled = false;
  change = (n: number) => {};
  touch = () => {};
  writeValue(n: number | null) {
    // A write from the form must not trigger another change event.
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
      // Report user edits back to the form.
      this.change(this.value);
    }
  }
}
