export type State =
  | { kind: "loading" }
  | { kind: "ready"; rows: string[] }
  | { kind: "failed"; error: string };
export function render(state: State) {
  switch (state.kind) {
    case "loading":
      return "Loading";
    case "ready":
      return String(state.rows.length);
    case "failed":
      return state.error;
  }
  // A new unhandled variant makes this assignment fail at compile time.
  const unexpected: never = state;
  return unexpected;
}
export function demo() {
  return render({ kind: "ready", rows: ["A"] });
}
