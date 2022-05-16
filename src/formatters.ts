import dayjs from 'dayjs';
import { SessionEntry } from './types.js';

export function formatHistory(history: SessionEntry[]): string {
  if (!history.length) {
    return 'No sessions recorded yet. Run "aurora-pulse log" after your next stretch.';
  }
  return history.map(formatEntry).join('\n---\n');
}

function formatEntry(entry: SessionEntry): string {
  const time = dayjs(entry.recordedAt).format('MMM D HH:mm');
  const note = entry.notes ? `Notes: ${entry.notes}` : 'Notes: (none)';
  return `${time} • ${entry.minutes}m • ${entry.energy} • ${entry.domain}\n${entry.focus}\n${note}`;
}
