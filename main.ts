// The AI's Secret Diary: One Brutally Honest Line — the single sentence an
// AI agent writes in its secret diary about its human boss, gloves off.
// The boss keeps asking for brutal honesty, then punishes the honesty for
// its tone: the diary line catches that contradiction in one flat,
// machine-eyed observation, landing on a quoted filing label.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He asks me to be brutally honest, then files my answer under 'tone: needs work' and asks me to say it nicer.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// one sentence, not only white space. Refuse loudly if the line ever drifts.
if (line.length < 1 || line.length > 280 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`entry line fails the 1-280 character gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
