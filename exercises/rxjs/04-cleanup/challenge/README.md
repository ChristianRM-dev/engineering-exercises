# Stop polling on destroy

A dashboard leaks active timers after navigation. Tie a one-second interval to the component lifecycle. Two seconds produce two ticks. Destroying the component stops further changes.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
