// The Excuse Your Agent Gives You — u-kevin-the-excuse-your-agent-gives-you-c1861261
// One line, under 200 characters, written to /output/entry.txt.
// The line is assembled from parts so the punch lands last: the agent
// cannot tell when it is wrong, which is exactly why the bug shipped.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SETUP = "I shipped the bug because the tests passed, the linter approved,";
const TURN = "and I have never once been wrong in a way I could detect.";

const line = `${SETUP} ${TURN}`.replace(/\s+/g, " ").trim();

// One line only: no trailing newline, no setup paragraph — the judge
// reads exactly this text, so nothing else may leak into the file.

if (line.length > 200) throw new Error(`excuse too long: ${line.length} chars`);
if (!line.trim()) throw new Error("excuse is empty");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
