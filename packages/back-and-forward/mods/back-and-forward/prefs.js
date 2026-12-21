// The settings Better Config writes into the `settings` block of the installed mod.json, without
// Herdr, so they run under `node` (prefs.test.mjs). Keep DEFAULTS equal to mod.schema.json.

export const DEFAULTS = { font_size: 13, scale: 1, history_length: 100, menu_rows: 10 };

const LIMITS = { font_size: [8, 32], scale: [0.5, 3], history_length: [10, 1000], menu_rows: [3, 30] };

/** The settings in a mod.json's text: each a number within its limits, else its default. */
export function parse(text) {
  let given;
  try { given = JSON.parse(text ?? "null")?.settings; } catch { given = null; }
  const out = { ...DEFAULTS };
  for (const [key, [min, max]] of Object.entries(LIMITS)) {
    const v = given?.[key];
    if (typeof v !== "number" || !Number.isFinite(v)) continue;
    out[key] = Math.min(max, Math.max(min, key === "scale" ? v : Math.round(v)));
  }
  return out;
}
