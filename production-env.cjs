const fs = require("node:fs");
const path = require("node:path");
const { processEnv, updateInitialEnv } = require("@next/env");

// Next normally reads .env.local in production too. Keep workstation settings
// out of the build and server when both environments share a checkout.
if (fs.existsSync(path.join(__dirname, ".env.local"))) {
  const files = [".env.production.local", ".env.production", ".env"].map((name) => {
    const filename = path.join(__dirname, name);
    const contents = fs.existsSync(filename) ? fs.readFileSync(filename, "utf8") : "";
    return { path: name, contents, env: {} };
  });

  processEnv(files, __dirname);
  updateInitialEnv(process.env);
}
