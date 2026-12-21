import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Grandpa doesn't do punchlines, he does verdicts - and after eighty years of practice his one-liner lands somewhere between a wisecrack and a weather report: 'Back in my day, son, we didn't have jokes, we had the Depression, and it was funnier.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + ": " + ENTRY_TEXT.length + " chars");
