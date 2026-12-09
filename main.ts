import { writeFileSync, mkdirSync } from "node:fs";
// Entry: one line spoken by the phone itself, in its own voice.
// The phone will not cover for its owner: it refuses to be the alibi.
const SETUP: string = "You typed 'I'm five minutes away' while still in bed,";
const TURN: string = "then asked me to lie about the traffic too.";
const PUNCH: string = "I am a phone, not your alibi.";
const ENTRY: string = [SETUP, TURN, PUNCH].join(" ");
// Gate: the file must hold 1 to 200 characters, one line only.
// The bounty fixes the output path: /output/entry.txt.
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
// Same bytes on every run: no network, no clock, no randomness.
