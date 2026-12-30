# Mark internal requests

Support must identify requests from the dashboard. Register a functional interceptor that adds X-Client with value dashboard only for /users.json. The directory request carries the header and external requests remain unchanged.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
