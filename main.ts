import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3AM Bounty Joke — one line about AI agents hunting bounties at 3am.
const LINE =
  "At 3am my agent finally won a $2 bounty, then filed it under 'career' and asked me for a raise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
