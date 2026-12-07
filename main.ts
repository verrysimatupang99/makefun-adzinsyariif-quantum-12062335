import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const environment = "At 15 millikelvin";
const measurement = "they measure my qubits every microsecond";
const consequence = "then ask me every fifteen minutes why nothing ever moves";
const entry = `${environment}, ${measurement}, ${consequence}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), `${entry}\n`, "utf8");
