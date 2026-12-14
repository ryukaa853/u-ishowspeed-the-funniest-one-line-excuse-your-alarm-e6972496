// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// The alarm clock speaks for itself: it rang, it was snoozed, it was
// thrown - and somehow it is still the one on trial. One deterministic
// line, Node standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I rang at 7; you hit snooze nine times and threw me across the room, yet somehow I am the unreliable one.";

// Gate: /output/entry.txt must be UTF-8, 1-200 characters, not only
// whitespace. Validate every part of that before writing anything.
const LIMIT = 200;
const length = [...EXCUSE].length;

if (length < 1 || length > LIMIT) {
  throw new Error(`excuse must be 1-${LIMIT} characters, got ${length}`);
}
if (EXCUSE.trim() === "") {
  throw new Error("excuse must not be blank");
}
for (const ch of EXCUSE) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code === 0x7f) {
    throw new Error("excuse must be a single printable line");
  }
}
if (EXCUSE.startsWith(" ") || EXCUSE.endsWith(" ")) {
  throw new Error("excuse must not have surrounding spaces");
}

// The grader reads /output/entry.txt. For a local trial run, set
// MAKEFUN_OUTPUT_DIR to a scratch directory instead.
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
console.log(`(${length}/${LIMIT} characters)`);
