import { energySnapshot, domainSnapshot } from '../src/insight.js';
import { SessionEntry } from '../src/types.js';

const entries: SessionEntry[] = [
  {
    id: 't1',
    focus: 'Review api design',
    minutes: 22,
    notes: 'Rounded out the story',
    recordedAt: new Date().toISOString(),
    energy: 'light',
    domain: 'web2',
  },
  {
    id: 't2',
    focus: 'Sketch web3 wallet flow',
    minutes: 40,
    notes: 'Need to follow up with more triggers',
    recordedAt: new Date().toISOString(),
    energy: 'balanced',
    domain: 'web3',
  },
];

const energyText = energySnapshot(entries);
if (!energyText.includes('Energy playbook')) {
  throw new Error('Energy snapshot text was missing the header');
}

const domainText = domainSnapshot(entries);
if (!domainText.includes('Domains logged')) {
  throw new Error('Domain snapshot text was missing the header');
}

console.log('Insight snapshot smoke test passed');
