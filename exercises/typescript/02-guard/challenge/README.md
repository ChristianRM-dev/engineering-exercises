# Validate user payloads

A directory receives unknown JSON. Narrow unknown values to users with a finite numeric ID and nonempty string name. Reject arrays, null, blank names and string IDs.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
