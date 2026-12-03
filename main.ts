// The Seriously Upgraded Fried Rice Recipe — a make.fun one-line entry
// program (Node 22, standard library only).
//
// The contest gate reads exactly one short entry of text from /output/entry.txt;
// this program writes the entry there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The upgrades that matter: day-old rice, an untouched minute in the wok
// for char, white pepper and fish sauce behind the soy, and a cold finish
// of sesame oil and chili crisp. Sections run in cooking order.
const SECTIONS = [
  'SERIOUSLY UPGRADED FRIED RICE — Start with 3 cups day-old jasmine rice, grains separated (fresh rice steams, old rice fries). ',
  'Scramble 3 eggs in a ripping-hot wok with 2 tbsp oil, 30 seconds, set aside as ribbons. ',
  'Sear 150g diced lap cheong (or shrimp) till the edges crisp; add 4 garlic cloves and the white parts of 4 scallions, 20 seconds. ',
  "Rice in, spread thin, DON'T stir for 60 seconds — char is flavour. ",
  'Toss with 1 tbsp light soy, 1 tsp dark soy, 1 tsp fish sauce, 1/2 tsp white pepper, 1/2 tsp sugar, a pinch of MSG (trust me). ',
  'Fold eggs back, kill the heat, add scallion greens and 1 tsp sesame oil. ',
  'Finish with crispy shallots and chili crisp. Rules: everything chopped before the wok heats; the rice should hiss, never steam; serve immediately — fried rice waits for no one.',
];

function recipe(): string {
  return SECTIONS.join('');
}

function plate(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = recipe();
plate(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
