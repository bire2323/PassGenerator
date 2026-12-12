import { analyzePasswordPatterns } from './analyzePasswordPatterns';

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function estimatePoolSize(analysis) {
  let pool = 0;
  if (analysis.hasLowercase) pool += 26;
  if (analysis.hasUppercase) pool += 26;
  if (analysis.hasNumbers) pool += 10;
  if (analysis.hasSymbols) pool += 33; // common printable ASCII symbols estimate
  return pool;
}

function estimateEntropyBits(length, poolSize) {
  if (!length || !poolSize) return 0;
  return length * Math.log2(poolSize);
}

/**
 * Transparent, heuristic password strength estimate.
 * This is NOT a guarantee of security and does NOT check breach databases.
 *
 * Scoring model (0-100 internal points, mapped to 5 levels):
 * - Length contribution: up to 35 points (longer passwords score higher)
 * - Diversity contribution: up to 20 points (character categories used)
 * - Entropy contribution: up to 25 points (estimated from length * log2(pool))
 * - Penalties: common patterns (-35), repeated chars (-15), sequential chars (-15),
 *   predictable construction (-10), very short length (-10)
 *
 * Final levels:
 * 0-19 VERY WEAK, 20-39 WEAK, 40-59 FAIR, 60-79 GOOD, 80-100 STRONG
 */
export function calculatePasswordStrength(password) {
  const analysis = analyzePasswordPatterns(password);
  const { length } = analysis;

  if (!length) {
    return {
      score: 0,
      label: 'VERY WEAK',
      segments: 0,
      points: 0,
      entropyBits: 0,
      analysis,
    };
  }

  const poolSize = estimatePoolSize(analysis);
  const entropyBits = estimateEntropyBits(length, poolSize);

  let points = 0;

  // Length contribution (not the only factor)
  points += Math.min(35, length * 2.2);

  // Diversity contribution
  points += analysis.categories * 5;

  // Entropy contribution (estimated character-space entropy)
  if (entropyBits >= 28) points += 5;
  if (entropyBits >= 36) points += 5;
  if (entropyBits >= 45) points += 5;
  if (entropyBits >= 60) points += 6;
  if (entropyBits >= 80) points += 4;

  // Penalties / predictable constructions
  if (analysis.commonPattern) points -= 35;
  if (analysis.repeatedPattern) points -= 15;
  if (analysis.sequentialPattern) points -= 15;
  if (length < 8) points -= 10;
  if (analysis.categories <= 1) points -= 10;
  if (/^[A-Za-z]+$/.test(password) && length < 12) points -= 8;
  if (/^[0-9]+$/.test(password)) points -= 12;
  if (/^[A-Z][a-z]+[0-9]+[!@#$%^&*()]?$/.test(password)) points -= 8; // predictable "Word1!" style

  points = clamp(Math.round(points), 0, 100);

  let level = { score: 1, label: 'VERY WEAK', segments: 1 };
  if (points >= 80) level = { score: 5, label: 'STRONG', segments: 5 };
  else if (points >= 60) level = { score: 4, label: 'GOOD', segments: 4 };
  else if (points >= 40) level = { score: 3, label: 'FAIR', segments: 3 };
  else if (points >= 20) level = { score: 2, label: 'WEAK', segments: 2 };

  return {
    ...level,
    points,
    entropyBits: Math.round(entropyBits),
    analysis,
  };
}
