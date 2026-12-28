// The song that has lived in the headphones longest, and the exact
// moment that keeps the thumb on replay: a voice that cracks halfway
// between begging someone to stay and forgiving them for leaving.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  '"Linger" by The Cranberries, on repeat for years for the second her voice cracks on "do you have to let it linger" — begging and forgiving in the same breath.';

if (line.includes('\n')) throw new Error('one line only');
if (line.length > 200) throw new Error(`line runs ${line.length} characters; the gate allows 200`);
for (const needed of ['Linger', 'Cranberries', 'repeat']) {
  if (!line.includes(needed)) throw new Error(`the line is missing ${needed}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`${line.length}/200 characters`);
console.log(line);
