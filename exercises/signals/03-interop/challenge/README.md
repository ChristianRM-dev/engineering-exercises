# Bridge search state

The directory UI uses signals while search uses streams. Bridge a query to RxJS and expose the delayed uppercase response as a signal. Start blank. Typing ada displays ADA after 50 ms and stale responses cannot overwrite it.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
