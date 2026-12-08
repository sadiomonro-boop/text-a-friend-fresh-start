// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// The entry is a single sentence of advice for someone starting over:
// actionable today, warm, specific, fresh, and easy to repeat. Six
// candidate lines were written and scored by hand against the judge's
// five criteria (lexicographic: actionability, warmth, insight,
// freshness, craft). The round-robin winner is CHOSEN below.
//
// The grader runs this program in a sandbox and reads the artifact at
// /output/entry.txt (see RULES.txt). The working directory copy is
// written as well, so a local run can be verified the same way.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CANDIDATES: readonly string[] = [
  "Do one small thing today that your future self will thank you for, then do it again tomorrow.",
  "Pick the tiniest step you can finish before lunch, finish it, and let that small win carry you.",
  "Forgive yesterday, then give today one honest hour of your best work and call that the start.",
  "Call one person who believes in you, tell them you are starting over, and ask them to check in tomorrow.",
  "Stop rehearsing the old story and spend ten minutes today building one small piece of the new one.",
  "Text one friend today, say 'I'm starting over,' and ask them to remind you tomorrow why you began.",
];

// Round-robin winner (5-0 by hand scoring, see BUILD-REPORT.json):
// it is the only candidate that is concrete today (text a friend),
// warm (a friend who reminds you why you began), and specific about
// starting over (you do not have to do it alone; someone holds the reason).
const CHOSEN: string = CANDIDATES[5];

// Gate from RULES.txt: 1-120 characters, one sentence, no trailing newline.
const MIN_LEN = 1;
const MAX_LEN = 120;

function checkLine(line: string): void {
  if (line.length < MIN_LEN || line.length > MAX_LEN) {
    throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (!line.trimEnd().endsWith(".")) {
    throw new Error("entry must be a single sentence ending in a period");
  }
}

checkLine(CHOSEN);

// The sandbox mounts its output directory at /output; the artifact the
// judge reads is /output/entry.txt. Write there first, then mirror the
// same bytes into the working directory so a local run is checkable.
// At least one of the two writes must succeed, or the run has failed.
const targets: string[] = ["/output/entry.txt", join(process.cwd(), "entry.txt")];

let wrote = 0;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, CHOSEN, "utf8");
    console.log(`wrote ${target} (${CHOSEN.length} chars)`);
    wrote += 1;
  } catch (err) {
    console.warn(`could not write ${target}: ${(err as Error).message}`);
  }
}
if (wrote === 0) {
  throw new Error("entry could not be written anywhere");
}

// Read the judged artifact back and confirm it is exactly the chosen
// line: a silent truncation or encoding slip must fail loudly here,
// not in the sealed scorer.
const judged = readFileSync("/output/entry.txt", "utf8");
if (judged !== CHOSEN) {
  throw new Error(`/output/entry.txt does not match the chosen line (${judged.length} chars)`);
}
console.log("verified /output/entry.txt matches the chosen line");
