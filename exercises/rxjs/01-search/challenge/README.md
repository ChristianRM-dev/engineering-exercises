# Debounce product search

Fast typing produces obsolete results. Trim and deduplicate terms, wait 250 ms and cancel stale requests. A burst of a then ad produces only AD. Clearing returns an empty string.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
