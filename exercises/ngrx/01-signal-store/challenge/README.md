# SignalStore order queue

A dispatcher needs a local order queue. Use SignalStore to expose orders, a derived count and an enqueue method. Adding A twice leaves one order and a count of one.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
