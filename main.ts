// fridge-light-3am-line
//
// The fridge light at 3 a.m. watches Dad's last pork chop disappear.
// The excuse ("he'll think he ate it") is what a person mumbles
// mid-bite; the blame lands on Dad himself at breakfast; the final
// clause is a new event — the light lit the thief rehearsing Dad's
// voice. Deliberately avoids the crowded field: no lasagna, no
// tiramisu, no "evening the edge", no dog or cat to blame.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  leftover: string;
  excuse: string;
  blame: string;
  turn: string;
}

const BEATS: Beats = {
  leftover: "3 a.m.: Dad's last pork chop, eaten with your fingers —",
  excuse: "'he'll think he ate it.'",
  blame: "At breakfast he'll blame himself;",
  turn: "I lit you rehearsing his voice.",
};

const LINE = `${BEATS.leftover} ${BEATS.excuse} ${BEATS.blame} ${BEATS.turn}`;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 160) {
    problems.push(`entry length ${line.length} outside 1-160 chars`);
  }
  if (line !== line.trim()) problems.push("leading/trailing whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("entry contains a newline");
  }
  return problems;
}

const problems = checkLine(LINE);
if (problems.length > 0) throw new Error(problems.join("; "));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
