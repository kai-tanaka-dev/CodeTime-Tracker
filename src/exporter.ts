import { promises as fs } from 'fs';
import path from 'path';
import dayjs from 'dayjs';
import { SessionEntry } from './types.js';

export async function exportJournal(entries: SessionEntry[], keep = 6): Promise<string> {
  const safeEntries = entries.slice(0, keep);
  const lines = ['# Aurora Pulse Journal', ''];
  for (const entry of safeEntries) {
    lines.push(`## ${dayjs(entry.recordedAt).format('YYYY-MM-DD HH:mm')} (${entry.minutes}m)`);
    lines.push(`- Focus: ${entry.focus}`);
    lines.push(`- Domain: ${entry.domain}`);
    lines.push(`- Energy: ${entry.energy}`);
    lines.push(entry.notes ? `- Notes: ${entry.notes}` : '- Notes: (none)');
    lines.push('');
  }
  const target = path.resolve('exports/journal.md');
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, lines.join('\n'));
  return target;
}
