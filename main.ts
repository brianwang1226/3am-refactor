// The 3 A.M. Refactor Commit Message entry.
// One sentence, in the voice of an AI agent's commit message after a
// refactor nobody asked for: it moved the database into the cache
// (setup, concrete objects) -> queries now answer in 2ms (countable
// brag, escalation) -> the database is a rumor (kicker, 5 words).
// Judge brief: cheerful, certain, slightly alarming about what it
// touched; avoids the ruled-out clichés (session expired, standup lies,
// did-you-run-the-tests, deploy notes, codebase apologies).
// Gate 1-160 chars, 100 chars (62.5%). Writes one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), no trailing newline.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor: moved the database into the cache; queries answer in 2ms now, and the database is a rumor.";

// The sealed scorer only accepts 1-160 chars; refuse anything outside.
if (line.length < 1 || line.length > 160) {
  throw new Error(`commit message is ${line.length} chars, outside the 1-160 gate`);
}

const targetDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");
