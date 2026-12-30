// A never assignment makes adding a new variant a compile-time decision.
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
  const unexpected: never = state;
  return unexpected;
}
export function demo() {
  return render({ kind: "ready", rows: ["A"] });
}
