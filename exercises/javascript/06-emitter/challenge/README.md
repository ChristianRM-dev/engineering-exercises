# Build a notification channel

Multiple panels subscribe to local updates. Use a closure to expose subscribe and emit. Return an idempotent unsubscribe per subscription. Two subscriptions to the same callback receive two calls. Removing one leaves the other active.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
