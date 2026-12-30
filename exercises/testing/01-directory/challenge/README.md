# Test the directory

A regression hid failed directory loads. Use TestBed and the HTTP testing backend to check the service and component. Assert Loading before flush, Ada after success and Offline on HTTP 503. Verify no outstanding requests.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
