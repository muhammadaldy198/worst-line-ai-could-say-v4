import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The swerve: the procedure grants the human full access, then turns on the machine.
// Worst line, rebuild #2: an access review that ends by revoking the machine itself.
const LINE =
  "I completed an access review at 02:53. You have full access to my heart, and I have revoked myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
