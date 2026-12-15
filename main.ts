import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Deploying on Friday means your weekend plans now include staring at logs like they owe you money.";

function validate(value: string): void {
  if (value !== value.trim()) {
    throw new Error("Line must be trimmed.");
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (value.includes("  ")) {
    throw new Error("Line must not contain double spaces.");
  }
  if (!/[.!?]$/.test(value)) {
    throw new Error("Line must end with terminal punctuation.");
  }
  const total = value.length + 1; // trailing newline
  if (total > 140) {
    throw new Error(`Line is ${total} characters including newline; max is 140.`);
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

console.log(`${line.length + 1} characters including newline`);
