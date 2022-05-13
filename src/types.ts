export type Domain = 'web2' | 'web3' | 'tooling' | 'ai' | 'bot' | 'research';
export type Energy = 'light' | 'balanced' | 'deep';

export interface TaskTemplate {
  id: string;
  focus: string;
  description: string;
  domain: Domain;
  energy: Energy;
}

export interface SessionPreview {
  suggestion: TaskTemplate;
  estimatedMinutes: number;
  followUp: string;
}

export interface SessionEntry {
  id: string;
  focus: string;
  minutes: number;
  notes: string;
  recordedAt: string;
  energy: Energy;
  domain: Domain;
}
