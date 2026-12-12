export function calculatePasswordStrength(password, options) {
  const length = password?.length || 0;
  const enabledCategories = Object.values(options || {}).filter(Boolean).length;

  if (length === 0) {
    return { score: 0, label: 'VERY WEAK', segments: 0, enabledCategories };
  }

  let points = 0;
  if (length >= 8) points += 1;
  if (length >= 12) points += 1;
  if (length >= 16) points += 1;
  if (length >= 20) points += 1;
  if (length >= 24) points += 1;
  points += Math.max(0, enabledCategories - 1);

  if (points <= 2) return { score: 1, label: 'VERY WEAK', segments: 1, enabledCategories };
  if (points <= 3) return { score: 2, label: 'WEAK', segments: 2, enabledCategories };
  if (points <= 5) return { score: 3, label: 'FAIR', segments: 3, enabledCategories };
  if (points <= 6) return { score: 4, label: 'GOOD', segments: 4, enabledCategories };
  return { score: 5, label: 'STRONG', segments: 5, enabledCategories };
}
