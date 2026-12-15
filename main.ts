// The 5 A.M. Alarm Clock Text-Off: one short funny line, ending with a
// period. Deterministic, no dependencies: writes entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after squeeze audit (see AUDIT.md): the draft's "messenger you
// are about to murder" is familiar alarm material. The winner casts the
// clock as a fed-up mediator between the owner's two selves — the 11 p.m.
// self who booked the wake-up and the 5 a.m. self demanding a refund —
// with the relationship punch landing last. 126 chars, ends with a period.
const entry =
  "It's 5 a.m.: your 11 p.m. self booked this wake-up, your 5 a.m. self wants a refund, and I'm done mediating this relationship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
