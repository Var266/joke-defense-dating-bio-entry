import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "Swipe right if you like long walks and longer context windows.";

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length out of range: ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
