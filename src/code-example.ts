import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

import type { Example } from "./entry";

@Component({
  templateUrl: "./code-example.html",
  styleUrl: "./code-example.css",
})
export class CodeExample {
  private readonly route = inject(ActivatedRoute);
  private readonly data = this.route.snapshot.data;
  readonly title: string = this.data["title"];
  private example: Example = this.data["example"];
  result = signal("Run the example");
  async run() {
    try {
      this.result.set(
        // Await both synchronous demos and promises before formatting.
        JSON.stringify(await this.example.demo(), null, 2) ?? "No result",
      );
    } catch (error) {
      this.result.set(String(error));
    }
  }
}
