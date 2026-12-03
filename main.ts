// One Sentence, One Unpopular Truth — make.fun entry
// Writes the single-sentence entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody is 'busy' anymore — we just scroll through other people's lives while pretending our own inbox is the emergency.";

function main(): void {
  // Sealed gate: 1-200 characters, exactly one sentence.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line out of bounds: ${LINE.length} chars`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
