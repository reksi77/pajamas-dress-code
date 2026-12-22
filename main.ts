import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I lost rock-paper-scissors to my bed at 7:12 — it threw blanket, I threw alarm clock, and a deal's a deal: pajamas till sunset.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
