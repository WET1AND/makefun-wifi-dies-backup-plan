// Revision after length check: 234/240, kept.
// Entry: Wi-Fi dies backup plan, one sentence 240.
// DS generated six candidates and self-ranked them;
// the coffee-shop refill version won on escalation.
// It starts calm and reasonable, rebooting, then
// quietly becomes a six-hour one-coffee occupation.
// The barista losing faith in humanity is the end
// reversal, a witness judging the backup plan.
// One small coffee against six hours is the number
// contrast past long winners use to land the joke.
// No links, names, or personal details, per brief.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "When the Wi-Fi dies, I calmly announce that the router is 'rebooting,' then drive to a coffee shop, order one small coffee, and become the woman who has been refilling it for six hours while the barista slowly loses faith in humanity.";
const CAP = 240;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
