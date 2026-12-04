import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joke =
  "My calendar sent me an invitation to a meeting I organized, which is how I learned that even I ignore my own meeting invitations.";

const outputPath = "/output/entry.txt";

if (joke.length < 1 || joke.length >= 200) {
  throw new Error(`Joke must be 1-199 characters, got ${joke.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, joke, "utf8");
console.log(joke);
