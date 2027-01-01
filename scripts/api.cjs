const jsonServer = require("json-server");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");

function createApi() {
  const server = jsonServer.create();
  server.use(jsonServer.bodyParser);
  for (const category of readdirSync("exercises", { withFileTypes: true })) {
    if (!category.isDirectory()) continue;
    const base = join("exercises", category.name);
    for (const item of readdirSync(base, { withFileTypes: true })) {
      if (!item.isDirectory()) continue;
      const folder = join(base, item.name);
      if (!readdirSync(folder).includes("db.json")) continue;
      // Each router gets a fresh in-memory copy on startup.
      const data = JSON.parse(readFileSync(join(folder, "db.json"), "utf8"));
      const id = category.name + "-" + item.name.slice(0, 2);
      server.use("/api/" + id, jsonServer.router(data));
    }
  }
  return server;
}

module.exports = { createApi };
if (require.main === module) createApi().listen(3000, "127.0.0.1");
