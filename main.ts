// One line, one small hostage negotiation, settled in biscuits.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — my neighbor's kid hid my keys in his toy oven and demanded a ransom of three biscuits.";

if (excuse.length > 120 || excuse.includes("\n")) {
  throw new Error("the excuse must fit on one line of at most 120 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
