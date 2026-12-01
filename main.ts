import { mkdirSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line, 200 characters or fewer,
// selling a completely useless everyday invention to a sharp-tongued investor.
const PITCH =
  "Investors, meet the SockDryer 3000: it dries one sock in eight hours using the heat of the other sock, which comes out wetter than when it went in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
