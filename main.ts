// Entry for make.fun competition:
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
// "One-Liner Open: The Funniest AI Agent Joke"
// One joke about AI agents, a single line of at most 280 characters.
// Writes the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My agent found the bug in my code. It was the bug it wrote yesterday.";

// The gate is 1-280 characters; fail loudly instead of shipping an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`entry is ${JOKE.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");
chmodSync(outPath, 0o644);
