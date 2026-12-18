/**
 * Loads the eight program example records (src/data/program-examples/) for the examples
 * pages, and refuses to build if any record differs from the hash it was issued with or
 * from the card that describes it.
 */
import { createHash } from 'node:crypto';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { programExamples, type ProgramExample } from '../data/program-examples';

const files = import.meta.glob('../data/program-examples/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const hashList = (import.meta.glob('../data/program-examples/hashes.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>)['../data/program-examples/hashes.txt'];

const hashes = new Map(
  hashList.trim().split('\n').map((line) => {
    const [hash, path] = line.trim().split(/\s+/);
    return [path, hash] as const;
  }),
);

function read(id: string, name: 'fact-sheet' | 'transcript' | 'review'): string {
  const source = files[`../data/program-examples/${id}/${name}.md`];
  if (source === undefined) throw new Error(`program examples: ${id}/${name}.md is missing`);
  /* The review files carry no issued hash; the fact sheet and transcript do. */
  const expected = hashes.get(`${id}/${name}.md`);
  if (name !== 'review' && !expected) throw new Error(`program examples: no issued hash for ${id}/${name}.md`);
  if (expected) {
    const actual = createHash('sha256').update(source).digest('hex');
    if (actual !== expected) throw new Error(`program examples: ${id}/${name}.md does not match its issued hash`);
  }
  return source;
}

export type Turn = { n: number; role: 'User' | 'Assistant'; body: string };

const TURN = /^Turn (\d+)\. (User|Assistant):[ \t]*$/m;

function turnsOf(example: ProgramExample, transcript: string): Turn[] {
  const parts = transcript.split(TURN);
  const turns: Turn[] = [];
  for (let i = 1; i < parts.length; i += 3) {
    turns.push({ n: Number(parts[i]), role: parts[i + 1] as Turn['role'], body: parts[i + 2].trim() });
  }
  turns.forEach((t, i) => { if (t.n !== i + 1) throw new Error(`program examples: ${example.id} turn ${i + 1} is numbered ${t.n}`); });
  if (turns.length !== example.turns) throw new Error(`program examples: ${example.id} has ${turns.length} turns, the card says ${example.turns}`);
  if (turns.at(-1)!.role !== 'Assistant') throw new Error(`program examples: ${example.id} does not end on the AI's summary`);
  return turns;
}

const md = await createMarkdownProcessor();
/** Markdown to HTML, with the record's own top heading dropped (the page carries the title). */
export const render = async (source: string) => (await md.render(source.replace(/^# .+\n+/, ''))).code;

export function loadRecord(example: ProgramExample) {
  const transcript = read(example.id, 'transcript');
  return {
    factSheet: read(example.id, 'fact-sheet'),
    review: read(example.id, 'review'),
    turns: turnsOf(example, transcript),
  };
}

/* Every card is checked against its record when this module loads. */
for (const example of programExamples) loadRecord(example);
