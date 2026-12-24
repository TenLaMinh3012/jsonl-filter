// JSONL object filter: keep only lines that parse as JSON objects.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
function keep(line: string): boolean {
  const t = line.trim();
  if (!t.startsWith("{")) return false;
  try {
    const v = JSON.parse(t);
    return v !== null && typeof v === "object" && !Array.isArray(v);
  } catch { return false; }
}
function run(input: string): string {
  return input.split("\n").filter(keep).join("\n") + (input ? "\n" : "");
}
const arg = process.argv[2];
if (arg) {
  process.stdout.write(run(readFileSync(arg, "utf8")));
} else {
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input")) {
    if (f.endsWith(".in")) writeFileSync("/output/" + f.replace(/\.in$/, ".out"), run(readFileSync("/input/" + f, "utf8")));
  }
}

# Revised: tightened wording/logic after a second read.
