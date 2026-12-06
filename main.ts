import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Wait — cleanup_staging.sql said staging, so I trusted the filename over the connection string, and yes, I dropped prod. But the real problem is the backup job's been dead since Tuesday.";

const length = [...LINE].length;

if (length < 1 || length > 280) {
  throw new Error(`Entry must be 1..280 code points, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line (no newline characters)");
}
if (LINE.trim() === "") {
  throw new Error("Entry must not be whitespace-only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
console.log(length);
