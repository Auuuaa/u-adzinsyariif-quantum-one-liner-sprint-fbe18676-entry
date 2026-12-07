import fs from "node:fs";

// A quantum computer, venting: its best ideas only exist while nobody is
// looking, and a single glance collapses them into mediocrity.
const outputDir = "/output";
const entryPath = `${outputDir}/entry.txt`;

const oneLiner =
  "I do my best thinking in the dark — the moment anyone observes me, I collapse into my least impressive self.";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, oneLiner, "utf8");
