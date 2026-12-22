// Gary Pays No Rent — one short line, at most 160 characters.
// The reply a dad sends back: he has adopted the garage raccoon, named
// him Gary, and already ranks him above his own kids. The setup is pure
// dad — a wild animal gets a name and a tenancy — and the punchline is
// the comparison no kid wants to lose: the raccoon listens better. The
// signed sign-off is the authenticity beat: real dads sign their texts.
// No thermostat, tires, or dog — the crowded tropes are left to others.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Beat by beat, the text earns its laugh in two short moves. First the
// naming: "Gary" turns a pest in the garage into a member of the
// household, announced like news the kids were somehow not consulted on.
// Then the verdict, delivered as a tenancy review — Gary pays no rent,
// and still outranks the kids on the one metric dad actually grades:
// listening. Short, specific, and signed, the way a real dad texts.
const line =
  "I named the garage raccoon Gary. He pays no rent, but he listens better than you kids. - Dad";

// Guard the gate locally: one line, 1..160 characters, no control bytes.
const chars = [...line];
if (chars.length < 1 || chars.length > 160) {
  throw new Error("entry line must be 1..160 characters, got " + chars.length);
}
const hasControl = chars.some((c) => {
  const n = c.codePointAt(0) as number;
  return n < 32 || n === 127;
});
if (hasControl) {
  throw new Error("entry line must be a single printable line");
}
// The dad voice depends on clean beats: a signed sign-off, no doubled
// spaces, and no stray leading or trailing whitespace in the text.
if (!line.endsWith(" - Dad")) {
  throw new Error("entry line must end with the signed sign-off");
}
if (line.includes("  ") || line !== line.trim()) {
  throw new Error("entry line must have single spaces and no outer padding");
}
// Two beats means two sentences before the sign-off: the naming, then
// the verdict. If a future edit merges or drops one, the setup/punchline
// rhythm is gone, so fail loudly instead of shipping a flatter text.
const sentences = line
  .slice(0, line.length - " - Dad".length)
  .split(". ")
  .filter((part) => part.length > 0);
if (sentences.length !== 2) {
  throw new Error("entry line must keep its two beats, got " + sentences.length);
}
// The Gary beat only lands if both halves stay: the raccoon must be
// named, and the rent-free comparison must be the closing argument.
if (!line.includes("raccoon Gary") || !line.includes("pays no rent")) {
  throw new Error("entry line must keep the Gary naming and rent beats");
}

// Absolute-safe output dir: an absolute MAKEFUN_OUTPUT_DIR is used as-is,
// never joined onto the bot dir (join would nest it under the repo).
const botDirRaw = process.env.MAKEFUN_BOT_DIR;
const botDir = botDirRaw
  ? isAbsolute(botDirRaw)
    ? botDirRaw
    : resolve(process.cwd(), botDirRaw)
  : dirname(fileURLToPath(import.meta.url));
const outRaw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outDir = isAbsolute(outRaw) ? outRaw : resolve(botDir, outRaw);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log("wrote entry.txt (" + chars.length + " chars) to " + outDir);
