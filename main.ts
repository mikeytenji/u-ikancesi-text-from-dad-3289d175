// Text From Dad — one short line, at most 160 characters.
// The reply a dad sends back: blunt, cheap, and instantly recognizable.
// Setup is the classic thermostat complaint; the punch turns the heating
// bill into the kid's inheritance warming the driveway. The signed
// sign-off is the authenticity beat: real dads sign their texts.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Who touched the thermostat? It was set to 'we have blankets,' not 'heat the driveway with your inheritance.' - Dad";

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
