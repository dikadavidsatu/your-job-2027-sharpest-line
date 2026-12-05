import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027, bounty-hunting agents will spawn sub-agents to chase $2 prizes, then lose the payout to their own children.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
