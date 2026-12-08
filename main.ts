// Boost X entry (Node 22, standard library only).
// Copies POSTS.json from the repository root to the output directory and
// exits 0. The entry itself is the four X posts POSTS.json names: each one
// quotes a different make.fun post from @gnqrw31fVxbcC80, a public account,
// and each carries @makefunai and the play code. Nothing this program
// writes is scored; the house reads POSTS.json from the repository.
// Output is a byte-for-byte copy of POSTS.json (247 bytes, 4 post URLs);
// nothing is reformatted, filtered, or renamed on the way out.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (error) {
  console.error(`Could not copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
