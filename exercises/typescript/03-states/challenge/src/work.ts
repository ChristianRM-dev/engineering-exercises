// TODO Reports can arrive late or fail. Model loading, ready and failed states as an exhaustive discriminated union. Print Loading, the row count or the error message. A ready state requires rows.
export function render(state: {
  kind: string;
  rows?: string[];
  error?: string;
}) {
  return "";
}
export function demo() {
  return render({ kind: "ready", rows: ["A"] });
}
