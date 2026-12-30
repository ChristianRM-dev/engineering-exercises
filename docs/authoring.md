# Adding an exercise

Keep the next unused two-digit ID and the existing category. A component exercise exports a standalone class named Exercise from challenge.ts and solution.ts. Put any route-scoped dependencies in an exported providers array and nested routes in routes. Share src/styles.scss. Add a separate exercise.spec.ts that imports the solution. To check a candidate locally, temporarily switch that import to the challenge.

For language exercises export demo from each file. The shared runner displays its return value. For testing exercises use example.ts, challenge.spec.ts and solution.spec.ts.

Include an English README with the same sections as the first exercise. Put the solution reasoning in a comment in the solution file. Add a catalog row to the root README using the existing column order. The catalog script generates static import paths for Angular at startup. Restart after adding files or editing the briefs. Run npm run validate before publishing.
