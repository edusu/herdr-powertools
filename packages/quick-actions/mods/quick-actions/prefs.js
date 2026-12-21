// The mod's settings: the `settings` block of its installed mod.json over these defaults
// (mod.schema.json describes them). Herdr reloads the mod when that file changes.
import { appHome, readTextFile } from "herdr";

export const DEFAULTS = { font_size: 12, scale: 1, background_timeout_min: 30, new_action_where: "tab", output_lines: 600 };
const RANGES = { font_size: [9, 20], scale: [0.75, 1.5], background_timeout_min: [1, 1440], output_lines: [50, 5000] };
const INTEGERS = ["background_timeout_min", "output_lines"];

/** The values in use. loadSettings() fills this object in place, so every module reads the same one. */
export const prefs = { ...DEFAULTS };

/** The settings from a mod.json `settings` block: numbers clamped to their range, anything else invalid falls back to its default. */
export function parseSettings(given) {
  const out = { ...DEFAULTS };
  if (!given || typeof given !== "object") return out;
  for (const [key, [min, max]] of Object.entries(RANGES)) {
    const n = given[key];
    if (typeof n !== "number" || !Number.isFinite(n)) continue;
    const v = Math.min(max, Math.max(min, n));
    out[key] = INTEGERS.includes(key) ? Math.round(v) : v;
  }
  if (given.new_action_where === "tab" || given.new_action_where === "background") out.new_action_where = given.new_action_where;
  return out;
}

export async function loadSettings() {
  try {
    const text = await readTextFile(`${appHome()}/mods/quick-actions/mod.json`);
    Object.assign(prefs, parseSettings(JSON.parse(text ?? "{}").settings));
  } catch { /* an unreadable mod.json keeps the defaults */ }
}
