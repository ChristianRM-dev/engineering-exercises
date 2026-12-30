# Normalize stock items

An inventory list gets duplicate IDs during updates. Use NgRx Entity to normalize stock and expose all rows through a selector. Saving A twice updates its name without duplication. Delete A leaves no rows.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
