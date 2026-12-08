import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "Toast the dry noodle block in a dry wok until edges bronze and smell of toasted grain, then boil in half the water so its starch turns the seasoning into a glossy, clinging sauce.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);

console.log("/output/entry.txt");
