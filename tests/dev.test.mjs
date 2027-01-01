import assert from "node:assert/strict";
import test from "node:test";
import { resolve } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { default: loadConfig } = require("next/dist/server/config");
const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

test("development resolves Tailwind from the homepage even with ancestor lockfiles", async () => {
  const root = resolve(import.meta.dirname, "..");
  const config = await loadConfig(PHASE_DEVELOPMENT_SERVER, root);
  assert.equal(config.turbopack.root, root);
});
