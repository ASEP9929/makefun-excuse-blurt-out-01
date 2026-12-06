import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Relax \u2014 the backup ran last night. ...You guys DO run the backup, right? Right?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
