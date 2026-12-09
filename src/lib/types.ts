export type StrengthLevel = 'weak' | 'medium' | 'strong' | 'very-strong';

export interface Criterion {
  id: string;
  label: string;
  met: boolean;
}

export interface PatternIssue {
  id: string;
  label: string;
}

export interface Suggestion {
  id: string;
  text: string;
}

export interface Analysis {
  score: number;
  maxScore: number;
  level: StrengthLevel;
  entropyBits: number;
  crackTime: string;
  length: number;
  criteria: Criterion[];
  issues: PatternIssue[];
  suggestions: Suggestion[];
}
