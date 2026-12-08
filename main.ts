// One-Shot TypeScript Prompt Formula — main.ts
// Writes the reusable prompt formula to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are the senior TypeScript engineer shipping {{APP_NAME}} — {{STACK}} from {{ENTRY_POINT}}. One pass, no TODOs, no stubs: every file compiles and runs.

Non-negotiable: strict TypeScript — no \`any\`, no \`as\` casts, no \`@ts-ignore\`, no \`!\`. Every function returns a typed result; every failure returns an error value its caller must handle. Never throw across a module boundary, never swallow an error, never log-and-continue. Every public function gets a unit test; every user flow gets one end-to-end test driving the real path.

Before you call it shipped, run {{GATE=npm run build && npm run lint && npm test}} until it exits 0 three times in a row, then run the app and finish {{SMOKE_TEST}} yourself. Show proof: the last 20 lines of test output, the exact commands run, and git status listing only intended files. A failing gate means fix the code, never the gate.

Variants: {{MODE=strict}} adds property tests for every parser; {{MODE=fast}} drops end-to-end tests but never the gate.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${[...FORMULA].length} characters)`);
