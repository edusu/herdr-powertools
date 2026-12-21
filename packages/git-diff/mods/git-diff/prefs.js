// The settings a person may change under `settings` in the installed mod.json, kept to
// the ranges mod.schema.json allows. Anything missing or out of place takes its default.

export const DEFAULTS = { font_size: 11, code_font_size: 0, scale: 1, view: "auto", wrap: true, show_list: true, context_lines: 3, tab_width: 4 };

const num = (v, min, max, fallback) => (typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback);
const int = (v, min, max, fallback) => Math.round(num(v, min, max, fallback));
const bool = (v, fallback) => (typeof v === "boolean" ? v : fallback);

/** The settings to draw with, from mod.json's `settings` block (any value). */
export function read(given) {
  const g = given && typeof given === "object" ? given : {}, d = DEFAULTS;
  return {
    font_size: num(g.font_size, 9, 20, d.font_size),
    // 0 follows the terminals' text size.
    code_font_size: g.code_font_size === 0 ? 0 : num(g.code_font_size, 8, 28, d.code_font_size),
    scale: num(g.scale, 0.75, 2, d.scale),
    view: ["auto", "split", "unified"].includes(g.view) ? g.view : d.view,
    wrap: bool(g.wrap, d.wrap),
    show_list: bool(g.show_list, d.show_list),
    // At least one line: git apply needs context to place a staged hunk.
    context_lines: int(g.context_lines, 1, 20, d.context_lines),
    tab_width: int(g.tab_width, 1, 8, d.tab_width),
  };
}
