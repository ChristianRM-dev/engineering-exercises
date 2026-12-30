# Test overlapping jobs

Search and upload share a timing pipeline. Write TestScheduler assertions for both modes using a-b---| as a source. With a at frame 0 and b at frame 2, parallel emits at 3 and 5 while latest emits only at 5.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
