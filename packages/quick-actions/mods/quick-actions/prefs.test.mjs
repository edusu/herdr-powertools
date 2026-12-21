import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { functionsFrom } from "../../../../docs/tests/mod-view.mjs";

const { DEFAULTS, parseSettings } = functionsFrom(new URL("./prefs.js", import.meta.url), {}, ["DEFAULTS", "parseSettings"]);
const plain = value => JSON.parse(JSON.stringify(value));

test("the schema's defaults are the code's", () => {
  const schema = JSON.parse(readFileSync(new URL("./mod.schema.json", import.meta.url), "utf8"));
  const described = Object.fromEntries(Object.entries(schema.properties.settings.properties).map(([key, s]) => [key, s.default]));
  assert.deepEqual(described, plain(DEFAULTS));
});

test("settings are clamped, rounded or fall back to their defaults", () => {
  assert.deepEqual(plain(parseSettings(undefined)), plain(DEFAULTS));
  assert.deepEqual(plain(parseSettings({ font_size: 40, scale: 0.1, background_timeout_min: 12.6, new_action_where: "pane", output_lines: "900" })),
    { ...plain(DEFAULTS), font_size: 20, scale: 0.75, background_timeout_min: 13 });
  assert.equal(parseSettings({ new_action_where: "background" }).new_action_where, "background");
});
