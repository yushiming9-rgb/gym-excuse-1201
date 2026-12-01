import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// The Funniest Gym Excuse — one line, at most 200 characters.
const ENTRY =
  'Skipping today — I read that rest days are important, and my body has been resting since 2019 out of caution.';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
