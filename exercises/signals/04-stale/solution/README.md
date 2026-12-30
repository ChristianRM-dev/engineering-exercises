# Repair stale totals

A computed signal derives the count synchronously. Returning a fresh array invalidates dependents.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
