// One packet, one genius upgrade: one sentence.
// Brown butter and crisp shallots instead of the usual chili crisp,
// egg emulsion, or miso butter; the starchy water emulsifies it all
// into a glossy sauce that clings to every strand.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "Brown butter until it smells like hazelnuts, crisp sliced shallots in it, then toss the noodles through with the seasoning packet and a splash of starchy water until glossy.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
