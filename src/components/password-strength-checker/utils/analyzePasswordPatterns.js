const COMMON_PASSWORDS = new Set([
  'password','123456','123456789','12345678','12345','qwerty','abc123','password1','111111','123123',
  'admin','letmein','welcome','monkey','dragon','master','sunshine','princess','football','iloveyou',
  '000000','654321','superman','qwerty123','1q2w3e4r','passw0rd','zaq12wsx','trustno1','password123','admin123'
]);

const SEQUENCES = [
  'abcdefghijklmnopqrstuvwxyz',
  'qwertyuiopasdfghjklzxcvbnm',
  '0123456789'
];

export function analyzePasswordPatterns(password) {
  const value = password || '';
  const lower = value.toLowerCase();

  const hasUppercase = /[A-Z]/.test(value);
  const hasLowercase = /[a-z]/.test(value);
  const hasNumbers = /[0-9]/.test(value);
  const hasSymbols = /[^A-Za-z0-9]/.test(value);
  const length = value.length;

  const commonPattern = COMMON_PASSWORDS.has(lower) ||
    /^(password|admin|welcome|letmein|qwerty|iloveyou)[!@#$0-9]*$/.test(lower);

  let repeatedPattern = false;
  if (/(.)\1{2,}/.test(value)) repeatedPattern = true;
  if (value.length >= 4) {
    const unique = new Set(value.toLowerCase().split('')).size;
    if (unique <= Math.max(1, Math.floor(value.length / 3))) repeatedPattern = true;
  }

  let sequentialPattern = false;
  if (length >= 3) {
    for (let i = 0; i <= lower.length - 3; i += 1) {
      const chunk = lower.slice(i, i + 3);
      if (chunk.length < 3) continue;
      const forward = SEQUENCES.some((seq) => seq.includes(chunk));
      const reverse = SEQUENCES.some((seq) => seq.includes(chunk.split('').reverse().join('')));
      if (forward || reverse) {
        sequentialPattern = true;
        break;
      }
      const codes = chunk.split('').map((c) => c.charCodeAt(0));
      const asc = codes[1] === codes[0] + 1 && codes[2] === codes[1] + 1;
      const desc = codes[1] === codes[0] - 1 && codes[2] === codes[1] - 1;
      if (asc || desc) {
        sequentialPattern = true;
        break;
      }
    }
  }

  const categories = [hasUppercase, hasLowercase, hasNumbers, hasSymbols].filter(Boolean).length;

  return {
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSymbols,
    categories,
    commonPattern,
    repeatedPattern,
    sequentialPattern,
  };
}
