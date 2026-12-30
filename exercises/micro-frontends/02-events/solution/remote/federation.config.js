const {
  withNativeFederation,
} = require("@angular-architects/native-federation/config");
module.exports = withNativeFederation({
  name: "remote",
  exposes: { "./Tile": "./src/tile.ts" },
  shared: Object.fromEntries(
    [
      "@angular/core",
      "@angular/core/primitives/di",
      "@angular/core/primitives/signals",
      "@angular/core/rxjs-interop",
      "@angular/common/http",
      "rxjs/operators",
      "@angular/common",
      "@angular/platform-browser",
      "rxjs",
    ].map((key) => [
      key,
      { singleton: true, strictVersion: true, requiredVersion: "auto" },
    ]),
  ),
});
