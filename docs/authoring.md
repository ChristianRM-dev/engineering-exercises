# Adding an exercise

Use the next unused two-digit ID in the category. Run `node scripts/new.mjs angular 11-example` to scaffold a component. Fill in the review notes, implementation and tests. Add a row to the root catalog with links to the directory, implementation and test.

Export a class named Exercise. Angular 20 defaults to standalone components. Import template dependencies locally and use separate HTML and CSS files. Keep global defaults in src/styles.css and app providers in src/main.ts. Bind injected dependencies to separate fields. Place services in the exercise's services directory and provide them locally. Use MockAPI for HTTP examples and deterministic fixtures with HttpTestingController in tests. Export routeProviders for feature state or effects and routes for child routes.

Language exercises export a demo function. Keep comments about implementation choices close to the code. Restart after editing review notes or fixtures. Run npm run validate before publishing.
