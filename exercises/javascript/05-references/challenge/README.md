# Fix a leaking profile edit

Editing a draft changes the live profile. Fix the nested mutation while preserving unrelated references. Editing the city to Lima leaves the original city Quito and keeps the preferences reference.

Start in src/. Look for TODO comments.

Run `npm ci`, then `npm start`. Run `npm test` to check behavior.
