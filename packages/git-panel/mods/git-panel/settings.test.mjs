import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { functionsFrom } from "../../../../docs/tests/mod-view.mjs";

const WRITERS = [{ id: "claude:haiku" }];
const settings = functionsFrom(new URL("./panel-settings.js", import.meta.url), { WRITERS }, ["parse"]);
// Spread into this realm: the module runs in its own, and deepEqual compares prototypes.
const parse = (given) => ({ ...settings.parse(given) });
const schema = JSON.parse(readFileSync(new URL("./mod.schema.json", import.meta.url), "utf8")).properties.settings.properties;

test("the schema's defaults are the code's, and bad values fall back or are clamped", () => {
  const defaults = parse(undefined);
  assert.deepEqual(defaults, { font: 12.5, scale: 1, writer: null, forge: true, forgeEvery: 60000, remoteEvery: 8000 });
  assert.deepEqual(parse(Object.fromEntries(Object.entries(schema).map(([k, v]) => [k, v.default]))), defaults);
  assert.deepEqual(parse({ font_size: 40, scale: "2", writer: "nobody", forge: "no", forge_every: "1s", remote_every: "soon" }),
    { ...defaults, font: 20, forgeEvery: 10000 });
  assert.deepEqual(parse({ font_size: 14, scale: 1.25, writer: "claude:haiku", forge: false, forge_every: "2m", remote_every: 3000 }),
    { font: 14, scale: 1.25, writer: "claude:haiku", forge: false, forgeEvery: 120000, remoteEvery: 3000 });
});
