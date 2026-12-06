// What You'd Do With Your Last $100 entry for make.fun.
// Writes one line (233 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The $100 splits into three concrete buys: $45 of gas, $40 of groceries,
// and $15 of flowers — each named with its amount so the line says exactly
// what the money is spent on and why, in plain words, in one read.
const line =
  "I'd spend my last $100 on $45 of gas, $40 of groceries, and $15 of flowers for my mom — because gas gets me to work, groceries get me through the week, and she's the only person who ever gave me everything and asked for nothing back.";

if (line.length > 280) throw new Error(`entry is ${line.length} characters, over the 280 limit`);
if (line.trim().length === 0) throw new Error("entry is blank");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read back and verify: the gate requires 1-280 UTF-8 characters, one line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) throw new Error("read-back mismatch: /output/entry.txt differs from the entry line");
if (written.includes("\n")) throw new Error("entry must be a single line");
console.log(`wrote ${line.length} characters to /output/entry.txt (verified by read-back)`);
