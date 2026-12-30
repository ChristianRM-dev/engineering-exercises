import type { EnvironmentProviders, Provider, Type } from "@angular/core";
import type { Routes } from "@angular/router";

export type Example = { demo: () => unknown };
type ComponentExercise = {
  Exercise: Type<unknown>;
  providers?: (Provider | EnvironmentProviders)[];
  routes?: Routes;
};
type Loader = () => Promise<ComponentExercise | Example>;
export interface Entry {
  id: string;
  title: string;
  path: string;
  category: string;
  suffix: string;
  brief: string;
  challenge: Loader;
  solution: Loader;
}
