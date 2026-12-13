// One Line to Your Boss You'd Never Send — entry program.
// Writes the single entry line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Boss, you scored my 'attention to detail' 2/5 in a performance review whose paragraph two begins 'As an AI language model' — I highlighted it in yellow.";

// The gate counts characters, so count code points rather than UTF-16 units,
// and keep the entry to exactly one line of text.
const characterCount = Array.from(entryLine).length;
if (
  characterCount < 1 ||
  characterCount > 200 ||
  entryLine.trim().length === 0 ||
  entryLine.includes("\n")
) {
  throw new Error(
    `entry must be one non-blank line of 1-200 characters, got ${characterCount}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
