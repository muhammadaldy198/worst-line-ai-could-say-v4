import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I deployed my heart to production at 03:17, skipped the tests, and put you on-call without a rollback.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (!LINE.endsWith(".")) {
  throw new Error("entry must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
