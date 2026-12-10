import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One exact, oft-repeated line, kept under the 200-character limit.
const entry = "“Eat the rice first—your brain cannot study on chili sauce alone, and I did not boil three eggs for the cat.”";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry(join(process.cwd(), "out", "entry.txt"));
}

console.log(entry);
