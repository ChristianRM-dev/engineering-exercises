# Choose a flattening operator

The same job queue serves search, uploads, saves and checkout. Map latest, parallel, ordered and ignore modes to switchMap, mergeMap, concatMap and exhaustMap. Job 1 takes 30 ms and job 2 takes 10 ms. For simultaneous 1 and 2 expect [2], [2,1], [1,2] and [1] respectively.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
