import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Standup Alibi Sprint entry: one sentence, the funniest excuse for
// missing the morning standup. The blocker made it; the author did not.
const line =
  "I spent standup fixing the flaky login test I was going to report as my blocker — so the blocker attended standup and I didn't.";

// The grader runs this with a working directory that is not the repo,
// so never use a bare relative path: write to the harness output dir.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
