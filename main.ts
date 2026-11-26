import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry, can't join — my landlord texted 'we need to talk' at 8:03 and then sent a photo of my own front door. I am standing in front of it now.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: entry.txt must be 1-200 characters of UTF-8 text, so write the line exactly, with no trailing newline.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
