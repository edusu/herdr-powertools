// The panel's settings: the `settings` block of the installed mod.json, which Better Config
// edits (the defaults and limits are described in mod.schema.json beside it). A value that is
// missing or of the wrong type takes its default; a number out of its range is brought into it.
import { readTextFile, appHome } from "herdr";
import { WRITERS } from "./write.js";

const UNITS = { ms: 1, s: 1000, m: 60000, h: 3600000 };
// "8s", "2m", "450ms", or a number of milliseconds; never under `least`, which keeps a
// typo from asking a server every few milliseconds.
function every(value, least, fallback) {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(ms|s|m|h)\s*$/.exec(typeof value === "string" ? value : "");
  const ms = typeof value === "number" ? value : match ? Number(match[1]) * UNITS[match[2]] : NaN;
  return Number.isFinite(ms) && ms > 0 ? Math.max(least, Math.round(ms)) : fallback;
}
const within = (value, least, most, fallback) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(most, Math.max(least, value)) : fallback;

export function parse(given) {
  const s = given !== null && typeof given === "object" && !Array.isArray(given) ? given : {};
  return {
    font: within(s.font_size, 9, 20, 12.5),
    scale: within(s.scale, 0.75, 2, 1),
    // "auto" (or anything unknown): the first writer whose CLI is installed.
    writer: WRITERS.some((w) => w.id === s.writer) ? s.writer : null,
    forge: typeof s.forge === "boolean" ? s.forge : true,
    forgeEvery: every(s.forge_every, 10000, 60000),
    remoteEvery: every(s.remote_every, 2000, 8000),
  };
}

export async function load(name) {
  try {
    return parse(JSON.parse((await readTextFile(`${appHome()}/mods/${name}/mod.json`)) ?? "{}").settings);
  } catch {
    return parse(undefined);
  }
}
