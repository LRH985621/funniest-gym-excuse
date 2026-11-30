import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I already did 100 squats today — getting up off the couch counts, right?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
