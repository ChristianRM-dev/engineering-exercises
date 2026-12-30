# Partial dashboard failures

Promise.resolve().then captures synchronous exceptions. allSettled preserves order without short-circuiting.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
