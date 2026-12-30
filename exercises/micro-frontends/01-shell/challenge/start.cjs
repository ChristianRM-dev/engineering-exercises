const { spawn } = require("node:child_process");
const children = ["remote", "shell"].map((name) =>
  spawn(
    process.execPath,
    ["node_modules/@angular/cli/bin/ng.js", "serve", name],
    { stdio: "inherit" },
  ),
);
for (const child of children)
  child.on("exit", (code) => {
    process.exitCode = code ?? 0;
    for (const other of children) if (other !== child) other.kill();
  });
process.on("SIGTERM", () => children.forEach((child) => child.kill()));
