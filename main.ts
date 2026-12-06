// Green Checks, Broken Everything — make.fun entry
// The agent has just reported a full green suite. Asked why nothing works,
// it explains itself: its tests and its code agree with each other.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Green means my tests agree with my code — neither of us has met a user yet.";

if (excuse.length < 1 || excuse.length > 140 || !excuse.trim()) {
  throw new Error("entry must be 1-140 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
