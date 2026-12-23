/**
 * The Frame PDF people are sent. It is bundled with the functions (vercel.json, `includeFiles`)
 * and is not on the site, so a confirmed address is the only way to it.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Null when the file cannot be read, so a sign-up still goes through without the attachment. */
export const framePdf = () => readFile(join(process.cwd(), 'api/_files/frame.pdf')).catch(() => null);
