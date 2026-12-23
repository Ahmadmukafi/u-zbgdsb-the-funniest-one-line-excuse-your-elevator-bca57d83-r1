import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The elevator finally returns the snooze-button favour.
const entry =
  "I stopped between 7 and 8 because 7B presses my CLOSE button like a snooze alarm, so today I hit snooze back and let his ice cream become soup.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
