import { SessionEntry } from './types.js';

function tally<T extends string>(entries: SessionEntry[], key: (entry: SessionEntry) => T): Map<T, number> {
  const map = new Map<T, number>();
  for (const entry of entries) {
    const value = key(entry);
    map.set(value, (map.get(value) ?? 0) + 1);
  }
  return map;
}

function renderCount(title: string, map: Map<string, number>): string {
  const rows = Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => `- ${label}: ${count}`);
  return `${title}\n${rows.join('\n')}`;
}

export function energySnapshot(entries: SessionEntry[]): string {
  const map = tally(entries, (entry) => entry.energy);
  return entries.length ? renderCount('Energy playbook:', map) : 'No energy data yet.';
}

export function domainSnapshot(entries: SessionEntry[]): string {
  const map = tally(entries, (entry) => entry.domain);
  return entries.length ? renderCount('Domains logged:', map) : 'No domain entries yet.';
}
