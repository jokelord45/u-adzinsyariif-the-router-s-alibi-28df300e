// The Router's Alibi — make.fun entry
// Writes one line: a WiFi router explaining why it dropped the
// connection at exactly the wrong moment. Node 22+, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't drop the connection — I heard 'this call decides everything' and gave your moment the dramatic pause it deserved. You're welcome.";

const out = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${out}`);
