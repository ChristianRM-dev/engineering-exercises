const { spawn } = require("node:child_process");
const { createApi } = require("./api.cjs");

const api = createApi().listen(3000, "127.0.0.1", () => {
  // Start Angular once the mock API is listening.
  const ng = spawn(
    process.execPath,
    ["node_modules/@angular/cli/bin/ng.js", "serve", ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  for (const signal of ["SIGINT", "SIGTERM"])
    process.on(signal, () => ng.kill(signal));
  ng.once("exit", (code) => {
    api.close();
    process.exitCode = code ?? 0;
  });
});
