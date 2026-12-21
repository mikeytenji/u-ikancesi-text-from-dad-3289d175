// Text From Dad — one short line, at most 160 characters.
// The reply a dad sends back: a conspiracy against mother, a disaster
// understated to "a little", a hard deadline when she lands, and the
// closing order that prices loyalty above towels. Every beat escalates
// in plain dad voice, and the signed sign-off is the authenticity beat:
// real dads sign their texts. No thermostat, tires, or dog — the three
// most crowded tropes in the field are deliberately left to everyone else.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Beat by beat, the text earns its laugh in four short moves. First the
// secrecy pact, which makes the kid an accomplice before anything has
// even gone wrong. Then the confession, with the flood shrunk to "a
// little" the way dads shrink every household catastrophe they caused.
// Then the clock: mother lands at six, so the joke gains a deadline and
// the kid gains a job. Last, the shopping list that is not really about
// towels at all, because loyalty is the actual thing being ordered.
const line =
  "Don't tell your mother. I fixed the sink and only flooded the kitchen a little. She lands at six. Bring towels and loyalty. - Dad";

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
// Four beats means four sentences before the sign-off; if a future edit
// merges or drops one, the escalation rhythm is gone, so fail loudly.
const sentences = line
  .slice(0, line.length - " - Dad".length)
  .split(". ")
  .filter((part) => part.length > 0);
if (sentences.length !== 4) {
  throw new Error("entry line must keep its four beats, got " + sentences.length);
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
