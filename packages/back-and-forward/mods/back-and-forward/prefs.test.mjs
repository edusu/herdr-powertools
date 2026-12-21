// node --test packages/back-and-forward/mods/back-and-forward/prefs.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as S from "./prefs.js";

test("settings fall back to their defaults and stay within their limits", () => {
  assert.deepEqual(S.parse(null), S.DEFAULTS);
  assert.deepEqual(S.parse("not json"), S.DEFAULTS);
  assert.deepEqual(S.parse(JSON.stringify({ settings: { font_size: 15.4, scale: 9, history_length: "50", menu_rows: 1 } })),
    { font_size: 15, scale: 3, history_length: 100, menu_rows: 3 });
});

test("the schema's defaults are the code's", () => {
  const schema = JSON.parse(readFileSync(new URL("./mod.schema.json", import.meta.url), "utf8"));
  const props = schema.properties.settings.properties;
  assert.deepEqual(Object.fromEntries(Object.entries(props).map(([k, v]) => [k, v.default])), S.DEFAULTS);
});
