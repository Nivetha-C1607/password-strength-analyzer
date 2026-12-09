const WORDS = [
  'harbor', 'cedar', 'orbit', 'quartz', 'meadow', 'falcon', 'cobalt', 'summit', 'lantern', 'ridge',
  'ember', 'willow', 'canyon', 'thistle', 'raven', 'glacier', 'juniper', 'marble', 'nimbus', 'onyx',
  'pebble', 'saffron', 'timber', 'violet', 'walnut', 'zephyr', 'basalt', 'citrus', 'dune', 'fjord',
  'garnet', 'hazel', 'iris', 'jade', 'kelp', 'lagoon', 'moss', 'nectar', 'opal', 'pine',
];

const SYMBOLS = '!@#$%^&*?-_=+';

function pick<T>(list: T[]): T {
  const index = new Uint32Array(1);
  crypto.getRandomValues(index);
  return list[index[0] % list.length];
}

function pickInt(max: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] % max;
}

export function generateStrongPassword(): string {
  const word1 = pick(WORDS);
  const word2 = pick(WORDS);
  const digits = `${pickInt(10)}${pickInt(10)}`;
  const symbol = pick(SYMBOLS.split(''));
  const upper = () => pick(word1.split('')).toUpperCase();

  const core = `${upper()}${word1}-${word2}-${digits}${symbol}`;
  return `${core}${pickInt(10)}`;
}
