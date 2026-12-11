import { mkdirSync as makeDir, writeFileSync as saveText } from "node:fs";
import { dirname as parentOf, join as joinPath } from "node:path";

// Mom at the soup pot, saying it exactly as she always does:
const momsLine =
  "“I counted the meatballs—eight went into the pot, so do not tell me the soup ate three by itself.”";

function deliver(target: string): void {
  makeDir(parentOf(target), { recursive: true });
  saveText(target, momsLine + "\n", "utf8");
}

const primary = "/output/entry.txt";
const fallback = joinPath(process.cwd(), "out", "entry.txt");

try {
  deliver(primary);
} catch {
  deliver(fallback);
}

process.stdout.write(momsLine + "\n");
