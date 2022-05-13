import { taskTemplates } from './data/taskTemplates.js';
import { Energy, SessionPreview, TaskTemplate } from './types.js';

function chooseRandom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function energyDuration(energy: Energy): number {
  const base: Record<Energy, number> = {
    light: 18,
    balanced: 32,
    deep: 48,
  };
  const jitter = Math.floor(Math.random() * 11) - 5;
  return Math.max(15, base[energy] + jitter);
}

function matchTemplates(anchor?: string): TaskTemplate[] {
  if (!anchor) {
    return taskTemplates;
  }
  const hint = anchor.toLowerCase();
  const filtered = taskTemplates.filter((template) =>
    template.domain === hint || template.focus.toLowerCase().includes(hint)
  );
  return filtered.length ? filtered : taskTemplates;
}

export function describeNextSession(anchor?: string): SessionPreview {
  const suggestion = chooseRandom(matchTemplates(anchor));
  const estimatedMinutes = energyDuration(suggestion.energy);
  const followUp = `Nightly prompt: ${suggestion.focus} (about ${estimatedMinutes} minutes). ${suggestion.description}`;
  return { suggestion, estimatedMinutes, followUp };
}
