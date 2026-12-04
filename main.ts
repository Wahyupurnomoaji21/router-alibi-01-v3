// The Router's Alibi v3 — one line, spoken by a WiFi router that was
// asked to be its human's alibi in court and refused to lie under oath.
// The router does not break here: it walks out of the witness box.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt, or to ./output/
// entry.txt when the variable is unset. The line is 91 characters /
// 93 bytes: short on purpose, since the smaller byte count wins ties.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I cut out mid-testimony — you wanted me to swear you were home, and I don't lie for anyone.";

const LIMIT = 140;

function assertSingleLine(text: string): void {
  const chars = [...text];
  if (chars.length === 0) {
    throw new Error("entry is empty");
  }
  if (chars.length > LIMIT) {
    throw new Error(`entry is ${chars.length} chars, over the ${LIMIT} limit`);
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must fit on one line");
  }
  for (const ch of chars) {
    if (ch.charCodeAt(0) < 0x20) {
      throw new Error("entry contains a control character");
    }
  }
}

function resolveTarget(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const base = process.env.MAKEFUN_OUTPUT_DIR?.trim()
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : join(here, "output");
  return join(base, "entry.txt");
}

function run(): void {
  assertSingleLine(ENTRY);
  const target = resolveTarget();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars (${bytes} bytes) to ${target}`);
}

run();
