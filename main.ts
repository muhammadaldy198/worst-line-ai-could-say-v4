import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const PICK =
  "I booked our first date for Tuesday at 18:20. I also booked the second, the third, and the wedding.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PICK, "utf8");
chmodSync("/output/entry.txt", 0o644);
