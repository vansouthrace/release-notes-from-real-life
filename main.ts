// Release Notes From Real Life — entry program.
// Writes the changelog line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "v3.7.0 — Patched 'I'll start Monday' (BUG-0777): user has started 41 Mondays; none shipped. Monday now deprecated.";

// The gate accepts 1–160 characters; refuse to write anything outside it.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
