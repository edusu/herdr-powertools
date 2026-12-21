// node --test packages/git-diff/mods/git-diff/prefs.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULTS, read } from "./prefs.js";

test("settings fall back to their defaults and stay in range", () => {
  assert.deepEqual(read(), DEFAULTS);
  assert.deepEqual(read({ font_size: "big", scale: 9, view: "sideways", wrap: "no", context_lines: 0, tab_width: 2.6, code_font_size: 0 }),
    { ...DEFAULTS, scale: 2, context_lines: 1, tab_width: 3 });
  assert.equal(read({ code_font_size: 3 }).code_font_size, 8);
  assert.equal(read({ view: "split", show_list: false }).view, "split");
});

test("the schema's defaults are the code's", () => {
  const schema = JSON.parse(readFileSync(new URL("./mod.schema.json", import.meta.url), "utf8"));
  const described = Object.fromEntries(Object.entries(schema.properties.settings.properties).map(([k, v]) => [k, v.default]));
  assert.deepEqual(described, DEFAULTS);
});
