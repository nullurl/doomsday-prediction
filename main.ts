// The End Is Nigh: Funniest Doomsday Prediction — the groundhog's shadow
// forecast is the mechanism of the end: six more weeks of winter, and the
// planet decides it has had enough. Date and reason are one idea: the
// Groundhog Day forecast itself ends the world.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The world ends on Groundhog Day, February 2, 2028, when the groundhog sees its shadow, predicts six more weeks of winter, and the planet decides it has had enough.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
