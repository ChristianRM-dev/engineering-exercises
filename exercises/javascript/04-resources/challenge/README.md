# Partial dashboard failures

Independent widgets should survive a failing neighbor. Start all loaders concurrently and retain input order. Return values for successes and null for each rejection or synchronous throw.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
