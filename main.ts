import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Skip the soup: whisk an egg yolk with the seasoning and hot starchy noodle water, then toss the drained noodles off-heat until each strand is glossy, silky and carbonara-rich.";

if (entry.length > 180) {
  throw new Error(`Entry is ${entry.length} characters, over the 180-character limit.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
