import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry =
  "After a graduate student measured me, I measured their mood; the \"no worries\" reply collapsed into sixteen carefully numbered paragraphs.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
