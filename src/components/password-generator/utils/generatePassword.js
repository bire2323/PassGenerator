import { CHARACTER_SETS } from './characterSets';

function getSecureRandomIndex(max) {
  if (max <= 0) return 0;
  const uint8 = new Uint8Array(1);
  const limit = Math.floor(256 / max) * max;
  let value = 256;
  while (value >= limit) {
    window.crypto.getRandomValues(uint8);
    value = uint8[0];
  }
  return value % max;
}

function pickRandomChar(chars) {
  return chars[getSecureRandomIndex(chars.length)];
}

function shuffleArray(items) {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = getSecureRandomIndex(i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function generatePassword({ length, options, minLength = 4, maxLength = 128 }) {
  const safeMin = Math.min(maxLength, Math.max(4, Number(minLength) || 4));
  const safeMax = Math.max(safeMin, Number(maxLength) || 32);
  const safeLength = Math.min(safeMax, Math.max(safeMin, Number(length) || 16));
  const enabledKeys = Object.keys(CHARACTER_SETS).filter((key) => options?.[key]);
  if (enabledKeys.length === 0) return '';

  const pool = enabledKeys.map((key) => CHARACTER_SETS[key]).join('');
  const required = enabledKeys.map((key) => pickRandomChar(CHARACTER_SETS[key]));
  const remainingCount = Math.max(0, safeLength - required.length);
  const remaining = Array.from({ length: remainingCount }, () => pickRandomChar(pool));

  return shuffleArray([...required, ...remaining]).slice(0, safeLength).join('');
}
