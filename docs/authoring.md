# Authoring a lab

Use the next unused numeric ID in a category. Keep the ID when changing its priority. Put the scenario in the exercise README, working fixtures and TODOs in the challenge, and reasoning in solution/README.md. Prefer a deterministic failure case over a network dependency. Keep both directories independently installable.

The base template pins Angular 20.3.15, NgRx 20.1.0, TypeScript 5.9.3, RxJS 7.8.2 and Vitest 3.2.6. Angular runs zoneless. Tests use TestBed with jsdom and inline component templates. Check the [Angular compatibility matrix](https://angular.dev/reference/versions) and npm peer requirements before upgrading. Keep npm lockfiles in sync. The federation template supplies an alternate dependency set for two-server projects.

For [StackBlitz GitHub imports](https://developer.stackblitz.com/guides/integration/open-from-github), open the single root link from the README in a clean browser. Confirm the imported root contains package.json, npm start launches and the initial interaction works without credentials. Check WebContainer support for the dependency versions before advertising compatibility.

After publishing main, run `node scripts/stackblitz.mjs` to publish a compact snapshot from HEAD. The stackblitz branch includes the original source directories, exercise briefs and one root installation. Use main for standalone installs, tests and Docker.
