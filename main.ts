// The Comment Above the Code — make.fun entry
// Writes exactly one line (the comment a developer left above fragile
// production code) to /output/entry.txt, as the competition requires.
// The joke: the TODO was written in 2016 to be removed once the
// migration finished. The migration finished in 2019. The TODO stayed.

import { mkdirSync, writeFileSync } from "node:fs";

// Winner from candidates.md (C01, 25/25): a TODO that outlived the
// migration it was waiting on — and became the migration itself.
const LINE =
  "// TODO(2016): remove this once the migration finishes. The migration finished in 2019. This stayed. It is the migration now.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
