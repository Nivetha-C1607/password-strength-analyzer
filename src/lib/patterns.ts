const COMMON_PATTERNS = [
  'password',
  'passwort',
  'passw0rd',
  '123456',
  '1234567',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty',
  'qwertyuiop',
  'asdfgh',
  'zxcvbn',
  'letmein',
  'welcome',
  'admin',
  'login',
  'iloveyou',
  'monkey',
  'dragon',
  'sunshine',
  'princess',
  'football',
  'baseball',
  'superman',
  'batman',
  'trustno1',
  'starwars',
  'master',
  'shadow',
  'michael',
  'jennifer',
  '111111',
  '000000',
  '121212',
  '654321',
  'abc123',
  'qazwsx',
  '1q2w3e',
  '1qaz2wsx',
];

const KEYBOARD_SEQUENCES = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', 'abcdefghijklmnopqrstuvwxyz'];

const LEET_MAP: Record<string, string> = {
  '0': 'o',
  '1': 'l',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '8': 'b',
  '@': 'a',
  '$': 's',
  '!': 'i',
  '|': 'l',
};

function deLeet(password: string): string {
  return password
    .toLowerCase()
    .split('')
    .map((ch) => LEET_MAP[ch] ?? ch)
    .join('');
}

export function containsCommonPassword(password: string): string | null {
  const simplified = deLeet(password);
  for (const common of COMMON_PATTERNS) {
    if (simplified.includes(common)) {
      return common;
    }
  }
  return null;
}

export function containsSequence(password: string, minRun = 4): string | null {
  const lower = password.toLowerCase();
  for (const seq of KEYBOARD_SEQUENCES) {
    for (let i = 0; i + minRun <= seq.length; i++) {
      const run = seq.slice(i, i + minRun);
      if (lower.includes(run) || lower.includes(run.split('').reverse().join(''))) {
        return run;
      }
    }
  }
  return null;
}

export function maxRepeatedRun(password: string): number {
  let max = 0;
  let current = 0;
  let prev = '';
  for (const ch of password) {
    current = ch === prev ? current + 1 : 1;
    prev = ch;
    if (current > max) max = current;
  }
  return max;
}

export function hasRepeatedChunks(password: string): string | null {
  if (password.length < 4) return null;
  for (let size = 1; size <= Math.floor(password.length / 2); size++) {
    const chunk = password.slice(0, size);
    let repeats = 1;
    for (let i = size; i + size <= password.length; i += size) {
      if (password.slice(i, i + size) === chunk) {
        repeats++;
      } else {
        break;
      }
    }
    if (repeats >= 3) return chunk;
  }
  return null;
}

export function hasYearLikeNumber(password: string): boolean {
  return /(19|20)\d{2}/.test(password);
}
