// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes exactly one line (the excuse) to /output/entry.txt.
// Gate: UTF-8 text, 1 to 280 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I read all three paragraphs, got emotional, dropped my phone on my face, " +
  "and my forehead — touched, but barely literate — replied k before I could stop it.";

if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${EXCUSE.length}`);
}
if (!EXCUSE.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
