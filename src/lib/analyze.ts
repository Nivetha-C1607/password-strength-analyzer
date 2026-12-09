import type { Analysis, Criterion, PatternIssue, StrengthLevel, Suggestion } from './types';
import { containsCommonPassword, containsSequence, hasRepeatedChunks, hasYearLikeNumber, maxRepeatedRun } from './patterns';

const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'abcdefghijklmnopqrstuvwxyz'.toUpperCase();
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?/~';

function passwordPoolSize(hasLower: boolean, hasUpper: boolean, hasDigits: boolean, hasSymbols: boolean): number {
  let pool = 0;
  if (hasLower) pool += LOWER.length;
  if (hasUpper) pool += UPPER.length;
  if (hasDigits) pool += DIGITS.length;
  if (hasSymbols) pool += SYMBOLS.length;
  return pool || 1;
}

function formatCrackTime(seconds: number): string {
  if (seconds < 1) return 'instantly';
  const units: Array<[string, number]> = [
    ['second', 60],
    ['minute', 60],
    ['hour', 24],
    ['day', 365],
    ['year', 100],
  ];
  let value = seconds;
  let unit = 'second';
  for (const [nextUnit, size] of units) {
    if (value < size) {
      unit = nextUnit;
      break;
    }
    value /= size;
    unit = nextUnit;
  }
  if (unit === 'second') return `${Math.round(value)} second${Math.round(value) === 1 ? '' : 's'}`;
  if (value >= 1_000_000_000) return 'billions of years';
  if (value >= 1_000_000) return 'millions of years';
  if (value >= 1000) return 'thousands of years';
  const rounded = Math.round(value);
  return `${rounded} ${unit}${rounded === 1 ? '' : 's'}`;
}

function levelFor(score: number, maxScore: number): StrengthLevel {
  const ratio = score / maxScore;
  if (ratio < 0.4) return 'weak';
  if (ratio < 0.65) return 'medium';
  if (ratio < 0.9) return 'strong';
  return 'very-strong';
}

export function analyze(password: string): Analysis {
  const length = password.length;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigits = /\d/.test(password);
  const hasSymbols = /[^a-zA-Z0-9\s]/.test(password);
  const hasSpaces = /\s/.test(password);

  const criteria: Criterion[] = [
    { id: 'length-12', label: 'At least 12 characters', met: length >= 12 },
    { id: 'lower', label: 'Lowercase letters', met: hasLower },
    { id: 'upper', label: 'Uppercase letters', met: hasUpper },
    { id: 'digits', label: 'Numbers', met: hasDigits },
    { id: 'symbols', label: 'Special characters', met: hasSymbols },
  ];

  const issues: PatternIssue[] = [];
  let penalty = 0;

  if (length > 0) {
    const common = containsCommonPassword(password);
    if (common) {
      issues.push({ id: 'common', label: `Contains a very common password pattern ("${common}")` });
      penalty += 3;
    }

    const seq = containsSequence(password);
    if (seq) {
      issues.push({ id: 'sequence', label: `Contains a predictable sequence ("${seq}")` });
      penalty += 2;
    }

    const repeats = maxRepeatedRun(password);
    if (repeats >= 3) {
      issues.push({ id: 'repeat', label: `Same character repeated ${repeats} times in a row` });
      penalty += 2;
    }

    const chunk = hasRepeatedChunks(password);
    if (chunk) {
      issues.push({ id: 'chunk', label: `Short block ("${chunk}") repeated over and over` });
      penalty += 2;
    }

    if (hasYearLikeNumber(password)) {
      issues.push({ id: 'year', label: 'Looks like it contains a year (easy to guess)' });
      penalty += 1;
    }

    if (hasSpaces) {
      issues.push({ id: 'space', label: 'Contains spaces' });
      penalty += 1;
    }
  }

  let score = 0;
  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;
  if (hasLower && hasUpper) score += 1;
  if (hasDigits) score += 1;
  if (hasSymbols) score += 1;
  score = Math.max(0, score - penalty);

  const maxScore = 6;
  const pool = passwordPoolSize(hasLower, hasUpper, hasDigits, hasSymbols);
  let entropy = length > 0 ? Math.log2(pool) * length : 0;
  if (issues.length > 0) {
    entropy = Math.min(entropy, 28);
  }

  const level = levelFor(score, maxScore);
  const guesses = Math.pow(2, entropy) / 2;
  const secondsPerGuess = 1e10;
  const crackTime = length === 0 ? '—' : formatCrackTime(guesses / secondsPerGuess);

  const suggestions: Suggestion[] = [];
  if (length === 0) {
    suggestions.push({ id: 'empty', text: 'Type a password to see the analysis.' });
  } else {
    if (length < 12) {
      suggestions.push({ id: 'longer', text: 'Make it longer — 12 or more characters is much harder to crack.' });
    }
    if (!hasUpper) suggestions.push({ id: 'upper', text: 'Add uppercase letters (A-Z).' });
    if (!hasLower) suggestions.push({ id: 'lower', text: 'Add lowercase letters (a-z).' });
    if (!hasDigits) suggestions.push({ id: 'digits', text: 'Add numbers (0-9).' });
    if (!hasSymbols) suggestions.push({ id: 'symbols', text: 'Add special characters like !, @ or #.' });
    if (issues.some((i) => i.id === 'common')) {
      suggestions.push({ id: 'avoid-common', text: 'Avoid common words like "password" or "qwerty" — even with small twists.' });
    }
    if (issues.some((i) => i.id === 'sequence' || i.id === 'repeat' || i.id === 'chunk')) {
      suggestions.push({ id: 'avoid-sequences', text: 'Break up repeated characters and keyboard patterns.' });
    }
    if (issues.some((i) => i.id === 'year')) {
      suggestions.push({ id: 'avoid-year', text: 'Leave out years and dates — attackers try those first.' });
    }
    if (suggestions.length === 0) {
      suggestions.push({ id: 'good', text: 'This password looks strong. Keep using unique passwords for every account.' });
    }
  }

  return {
    score,
    maxScore,
    level,
    entropyBits: Math.round(entropy),
    crackTime,
    length,
    criteria,
    issues,
    suggestions,
  };
}
