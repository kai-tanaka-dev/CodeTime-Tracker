import { TaskTemplate } from '../types.js';

export const taskTemplates: TaskTemplate[] = [
  {
    id: 'map-sprint',
    focus: 'Map out a nightly lightning sprint for at least three oddball modules',
    description: 'Write tiny notes for each module so the next coding session has cues and boundaries.',
    domain: 'tooling',
    energy: 'light',
  },
  {
    id: 'web2-echo',
    focus: 'Stitch together a small API contract with a mock response',
    description: 'Sequence a fetch story that later gets wired into front-end experiments.',
    domain: 'web2',
    energy: 'balanced',
  },
  {
    id: 'web3-fieldnotes',
    focus: 'Document the last on-chain hike to see where the nodes misalign',
    description: 'Capture a quick run-through of the state transitions you can revisit later.',
    domain: 'web3',
    energy: 'balanced',
  },
  {
    id: 'ai-lab',
    focus: 'Prototype a tiny prompt or reward signal for the bot assistant',
    description: 'Jot down the canned responses and how you will evaluate them later.',
    domain: 'ai',
    energy: 'deep',
  },
  {
    id: 'bot-shift',
    focus: 'Tweak a bot’s watchlist so it nudges future sessions politely',
    description: 'Add calming copy and a reminder of the personal rule you are practicing.',
    domain: 'bot',
    energy: 'light',
  },
  {
    id: 'research-spiral',
    focus: 'Capture two quick notes on a paper or article you skimmed',
    description: 'Rephrase the takeaways so the next session can build on them instantly.',
    domain: 'research',
    energy: 'balanced',
  },
  {
    id: 'stack-clarity',
    focus: 'Audit the stack trace of a recent failure and note the fix path',
    description: 'List three decisions that got you out of the jam so you do not repeat it.',
    domain: 'tooling',
    energy: 'deep',
  },
  {
    id: 'web3-pulse',
    focus: 'Draft a short ledger entry that contrasts a web2 API with a new web3 hook',
    description: 'Frame the story in a way that your future self can remember why the switch happened.',
    domain: 'web3',
    energy: 'light',
  },
];
