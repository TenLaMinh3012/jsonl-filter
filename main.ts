// JSONL object filter: keep only lines that parse as JSON objects.
// Numbers, strings, arrays, null, and broken lines are all dropped.
// A leading "{" check skips most non-objects before paying for a parse.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";

// True only when the trimmed line is a JSON object (not array/null).
function keep(line: string): boolean {
  const t = line.trim();
  if (!t.startsWith("{")) return false;
  try {
    const v = JSON.parse(t);
    return v !== null && typeof v === "object" && !Array.isArray(v);
  } catch {
    return false;
  }
}

// Filter every line, preserving order, with one trailing newline.
function run(input: string): string {
  const kept = input.split(/\r?\n/).filter(keep);
  return kept.length ? kept.join("\n") + "\n" : "";
}

const arg = process.argv[2];
if (arg) {
  // Single-file mode: result goes to stdout.
  process.stdout.write(run(readFileSync(arg, "utf8")));
} else {
  // Batch mode: every /input/*.in becomes /output/*.out.
  mkdirSync("/output", { recursive: true });
  for (const f of readdirSync("/input")) {
    if (f.endsWith(".in")) {
      writeFileSync(
        "/output/" + f.replace(/\.in$/, ".out"),
        run(readFileSync("/input/" + f, "utf8")),
      );
    }
  }
}
