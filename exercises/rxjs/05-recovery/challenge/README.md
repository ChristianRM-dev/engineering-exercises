# Recover an order lookup

A flaky lookup must not leave a blank panel. Retry a failed factory twice before returning Offline. Stop on first success and call a permanently failing factory exactly three times.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
