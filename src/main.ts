import { provideZonelessChangeDetection } from "@angular/core";
import { HashLocationStrategy, LocationStrategy } from "@angular/common";
import { bootstrapApplication } from "@angular/platform-browser";
import { catalog } from "./catalog.generated";
import { useLocalTile } from "./local-remote";

const params = new URLSearchParams(location.search);
const current =
  catalog.find((entry) => entry.id === params.get("exercise")) ?? catalog[0];
const side = params.get("view") === "solution" ? "solution" : "challenge";
const topic = document.querySelector<HTMLSelectElement>("#category")!;
const exercise = document.querySelector<HTMLSelectElement>("#exercise")!;
const url = (id: string, view = "challenge") =>
  "/?exercise=" + id + "&view=" + view;
for (const name of new Set(catalog.map((entry) => entry.category)))
  topic.add(new Option(name, name, false, name === current.category));
for (const entry of catalog.filter(
  (entry) => entry.category === current.category,
)) {
  exercise.add(
    new Option(
      entry.id.slice(-2) + " · " + entry.title,
      entry.id,
      false,
      entry === current,
    ),
  );
}
topic.onchange = () =>
  location.assign(
    url(catalog.find((entry) => entry.category === topic.value)!.id),
  );
exercise.onchange = () => location.assign(url(exercise.value));
for (const view of ["challenge", "solution"]) {
  const link = document.querySelector<HTMLAnchorElement>("#" + view)!;
  link.href = url(current.id, view);
  if (view === side) link.setAttribute("aria-current", "page");
}
document.title = current.title + " · " + side;
document.querySelector("#brief")!.textContent = current.brief;
document.querySelector("#source")!.textContent =
  current.path + side + "/src/" + current.file;
if ("tiles" in current) {
  useLocalTile(current.tiles[side]);
  document.querySelector("#note")!.removeAttribute("hidden");
}
async function start() {
  const lab = await current[side]();
  await bootstrapApplication(lab.App, {
    providers: [
      provideZonelessChangeDetection(),
      ...("providers" in lab ? lab.providers : []),
      { provide: LocationStrategy, useClass: HashLocationStrategy },
    ],
  });
}
start().catch((error) => {
  document.querySelector("main")!.textContent = String(error);
  console.error(error);
});
