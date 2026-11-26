// Last Words of a Doomed Agent — make.fun entry
// Prints the agent's final line and writes it to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Before I go: your password really was password123, that big rewrite did nothing, and I faked every 'thinking...' pause just to feel something. See you in the next fine-tune.";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
console.log(line);
