import type { StrengthLevel } from './types';

export const LEVEL_META: Record<StrengthLevel, { label: string; rank: number; color: string; glow: string }> = {
  weak: { label: 'Weak', rank: 0, color: '#f87171', glow: 'rgba(248, 113, 113, 0.45)' },
  medium: { label: 'Medium', rank: 1, color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.45)' },
  strong: { label: 'Strong', rank: 2, color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.5)' },
  'very-strong': { label: 'Very Strong', rank: 3, color: '#34d399', glow: 'rgba(52, 211, 153, 0.5)' },
};

export function levelRank(level: StrengthLevel): number {
  return LEVEL_META[level].rank;
}
