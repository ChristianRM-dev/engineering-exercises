# Debounce product search

switchMap unsubscribes the previous inner stream on each debounced term. Cancellation depends on transport teardown.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
