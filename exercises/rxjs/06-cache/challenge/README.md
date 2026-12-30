# Share directory requests

Two panels request the same directory. Share one in-flight HTTP call and replay its result for the component lifetime. A late subscriber reuses the response. Explicit refresh invalidates it and starts a new call.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
