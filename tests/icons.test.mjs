// node tests/icons.test.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";

globalThis.nkdRadial = createRequire(import.meta.url)("../js/lib/nkd_radial.js");
await import("../js/lib/lucide_data.js");
const { ICONS, ICON_CATS, ICON_TAGS } = nkdRadial;

// Every icon the picker lists or searches has a drawing.
const listed = new Set([...Object.values(ICON_CATS).flat(), ...Object.keys(ICON_TAGS)]);
assert.deepEqual([...listed].filter((name) => !ICONS[name]?.length), []);

// Menus saved with the old names keep their icon, and the picker shows it once.
for (const [old, name] of [["trash2", "trash-2"], ["aarrow-down", "a-arrow-down"], ["grid2x2", "grid-2x2"], ["grid2-x2", "grid-2x2"]]) {
  assert.equal(ICONS[old], ICONS[name]);
  assert.ok(Object.keys(ICONS).includes(name) && !Object.keys(ICONS).includes(old));
}

console.log("icons ok");
