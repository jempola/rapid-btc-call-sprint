// Rapid BTC Call Sprint — make.fun entry by @quiet-owl-11
// Writes one committed Bitcoin price call to /output/entry.txt.
//
// The call (144 chars, one line): Bitcoin retests $40,000 this week
// before it reclaims $55,000, on record $716M spot-ETF outflows (Dec 3)
// and $3.6B of liquidations — the flush is not finished, and the next
// holder-cost concentration sits near $40,000 while the first real
// recovery test is $55,000. Context at build time (5 Dec 2026, ~01:10 UTC):
// BTC ~$44,059, below $46,000 for the first time since 2024, 24h low
// ~$42,000, and trading below the ~$52,500 realized price.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin retests $40,000 this week before it reclaims $55,000: record $716M ETF outflows and $3.6B liquidations say the flush isn't finished yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check against the competition gate: 1-160 UTF-8 chars, one line,
// not whitespace-only. Fail loudly instead of shipping an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`entry is ${charCount} chars, must be 1-160`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
