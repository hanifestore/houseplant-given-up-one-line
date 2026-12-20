// One Line From a Houseplant That Has Given Up
// One scene: the owner waters only when the smoke alarm chirps
// at 3 a.m. The plant has done the math on that schedule and
// switched sides -- the last clause is the verdict, with the
// rooting pun doing double duty. No generic thirst, no plea:
// the plant is not asking anymore, it is defecting.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const time = "3 a.m.";
const trigger = "the smoke alarm chirps";

const beats = [
  `You water me only when ${trigger} at ${time},`,
  `so I've started rooting for the fire.`,
];
const line = beats.join(" ");

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

const outDir = existsSync("/output") ? "/output" : ".";
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${line.length} characters`);
