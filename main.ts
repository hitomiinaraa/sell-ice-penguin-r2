// Courtship, outbid by the bagful.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "The last penguin brought her a pebble. Slide in with a whole bag of imported ice and watch her face.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
// Morning keeps its own unhurried rhythm.
