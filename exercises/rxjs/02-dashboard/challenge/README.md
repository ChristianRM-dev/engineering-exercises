# Combine dashboard requests

Reports need both snapshots and live totals. Use forkJoin for completed calls and combineLatest for live updates. Inputs 1,2 and 10 produce final total 12. Live changes recalculate after both emit.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
