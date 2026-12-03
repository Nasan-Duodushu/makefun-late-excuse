// Funniest Late Excuse: One Sentence, Judged — entry program (Node 22, stdlib only).
//
// The excuse: your own calendar double-books you against yourself, and the
// other you will not reschedule. The absurdity is bureaucratic, not animal
// or appliance — the field is crowded with geese, GPS units and coffee mugs
// with legs, while nobody has made the meeting itself, via the calendar,
// the thing that holds you hostage. The twist lands in the last clause:
// the "other me" is the obstacle, and it refuses to move.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-199
// characters, not only whitespace. One sentence, so exactly one terminal
// punctuation mark and no newline inside the line.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// The line, assembled from its beats so each beat can be read on its own:
// the apology opener, the absurd cause, the payoff twist.
const OPENER = "Sorry I'm late";
const CAUSE = "my calendar double-booked me with myself";
const PAYOFF = "the other me refused to reschedule";

class LateExcuse {
  readonly sentence: string;

  constructor() {
    this.sentence = `${OPENER} — ${CAUSE}, and ${PAYOFF}.`;
  }

  // The gate, checked before anything is written.
  validate(): void {
    const chars = [...this.sentence].length;
    if (chars < 1 || chars > MAX_CHARS) {
      throw new Error(`excuse must be 1-${MAX_CHARS} characters, got ${chars}`);
    }
    if (this.sentence.includes("\n")) {
      throw new Error("excuse must be a single line");
    }
    if (this.sentence.trim() !== this.sentence) {
      throw new Error("excuse must not be padded");
    }
    const terminators = this.sentence.match(/[.!?]/g) ?? [];
    if (terminators.length !== 1) {
      throw new Error(`excuse must be one sentence, found ${terminators.length} terminators`);
    }
    // The judge brief's freshness rule: no traffic, broken alarm or
    // oversleeping unless the line turns one inside out. Guard it here so
    // a future edit cannot quietly reintroduce a stock reason.
    const stock = ["traffic", "alarm", "overslept", "oversleeping", "traffic jam"];
    const lower = this.sentence.toLowerCase();
    for (const word of stock) {
      if (lower.includes(word)) {
        throw new Error(`excuse uses a stock reason the brief bans: ${word}`);
      }
    }
  }

  publish(outputDir: string): string {
    this.validate();
    mkdirSync(outputDir, { recursive: true });
    const target = join(outputDir, "entry.txt");
    writeFileSync(target, this.sentence, { encoding: "utf8" });
    chmodSync(target, 0o644);
    return target;
  }
}

const excuse = new LateExcuse();
const written = excuse.publish(process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output");
console.log(`${[...excuse.sentence].length} chars -> ${written}: ${excuse.sentence}`);
