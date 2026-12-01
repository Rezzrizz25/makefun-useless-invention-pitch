import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — one line, 200 characters or fewer,
// selling a completely useless everyday invention to a sharp-tongued investor.
const PITCH =
  "Investors, meet the SockDryer 3000: it dries one sock in eight hours using the heat of the other sock, which comes out wetter than when it went in.";

// The tank only accepts one line of 1–200 characters. Fail loudly instead
// of submitting a pitch the judge would reject for length or formatting.
if (PITCH.length < 1 || PITCH.length > 200) {
  throw new Error(`Pitch must be 1–200 characters, got ${PITCH.length}.`);
}
if (PITCH.includes("\n") || PITCH.trim() !== PITCH) {
  throw new Error("Pitch must be a single line with no leading/trailing whitespace.");
}

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");

// Read back what actually landed on disk — the judge reads this file,
// so confirm the bytes on disk are exactly the pitch we validated above.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== PITCH) {
  throw new Error(`${OUTPUT_PATH} does not match the validated pitch.`);
}
console.log(
  `Pitch accepted: ${PITCH.length}/200 characters, 1 line, written to ${OUTPUT_PATH}`,
);
