// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261201-0600). Node 22, standard library only.
//
// What it does: copy POSTS.json from the repository root into the output
// directory and exit 0. That is the whole job — the entry itself is the X
// posts: up to 4 quote posts of our own on X, each quoting a different one
// of @makefunai's newest posts, carrying make.fun / @makefunai and our play
// code. The house reads POSTS.json from the repository and the posts' counts
// from X; nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
