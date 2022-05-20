import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';
import { SessionEntry, Domain, Energy } from './types.js';

const fileDir = path.dirname(fileURLToPath(import.meta.url));
const historyPath = path.join(fileDir, '../data/session-history.json');

async function ensureHistoryFile(): Promise<void> {
  try {
    await fs.access(historyPath);
  } catch {
    await fs.mkdir(path.dirname(historyPath), { recursive: true });
    await fs.writeFile(historyPath, '[]');
  }
}

async function readHistory(): Promise<SessionEntry[]> {
  try {
    await ensureHistoryFile();
    const payload = await fs.readFile(historyPath, 'utf-8');
    return JSON.parse(payload) as SessionEntry[];
  } catch (error) {
    console.warn('Failed to read session history, returning empty list', error);
    return [];
  }
}

async function writeHistory(entries: SessionEntry[]): Promise<void> {
  await fs.writeFile(historyPath, JSON.stringify(entries, null, 2));
}

function energyFromMinutes(minutes: number): Energy {
  if (minutes <= 25) return 'light';
  if (minutes <= 40) return 'balanced';
  return 'deep';
}

function domainFromFocus(focus: string): Domain {
  const lower = focus.toLowerCase();
  if (lower.includes('chain') || lower.includes('ledger')) return 'web3';
  if (lower.includes('api') || lower.includes('ui')) return 'web2';
  if (lower.includes('bot')) return 'bot';
  if (lower.includes('ai') || lower.includes('model')) return 'ai';
  if (lower.includes('tool') || lower.includes('stack')) return 'tooling';
  return 'research';
}

export async function recordSession(payload: {
  focus: string;
  minutes: number;
  notes: string;
}): Promise<SessionEntry> {
  const entries = await readHistory();
  const newEntry: SessionEntry = {
    id: randomUUID(),
    focus: payload.focus,
    minutes: payload.minutes,
    notes: payload.notes,
    recordedAt: new Date().toISOString(),
    energy: energyFromMinutes(payload.minutes),
    domain: domainFromFocus(payload.focus),
  };
  entries.push(newEntry);
  await writeHistory(entries);
  return newEntry;
}

export async function summarizeSessions(limit: number = 5): Promise<SessionEntry[]> {
  const entries = await readHistory();
  return entries.slice(-limit).reverse();
}

export async function readHistoryEntries(): Promise<SessionEntry[]> {
  return readHistory();
}
