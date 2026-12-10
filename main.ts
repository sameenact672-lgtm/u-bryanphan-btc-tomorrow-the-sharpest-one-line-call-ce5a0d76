import { mkdirSync, writeFileSync } from "node:fs";

const sharpestBtcCall =
  "BTC/USD will close at $51,240 on December 11, 2026, as short covering extends its reclaim of $50,000 despite the Fed rate hike.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sharpestBtcCall + "\n");
console.log(sharpestBtcCall);
