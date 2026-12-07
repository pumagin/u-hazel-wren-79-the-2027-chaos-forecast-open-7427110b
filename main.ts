// The 2027 Chaos Forecast Open — entry program.
// Writes one single-line forecast (<=140 chars) to entry.txt in the output dir.
// Stdlib only. Never deletes the output directory.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT: string = path.dirname(fileURLToPath(import.meta.url));

const ENTRY: string =
  "2027: the ATM flashes 'temporarily unavailable', rent jumps 40%, and your boss smiles 'We're family' — then fires half the office by email.";

function resolveOutputDir(): string {
  const env: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env.trim() === "") {
    return path.join(ROOT, "out");
  }
  if (path.isAbsolute(env)) {
    return env;
  }
  return path.resolve(ROOT, env);
}

const outDir: string = resolveOutputDir();
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${path.join(outDir, "entry.txt")}`);
