function buildSuggestions(analysis, isEmpty) {
  if (isEmpty) {
    return [
      { id: 'start', text: 'Start typing a test password to see tailored improvement suggestions.', tone: 'neutral' },
      { id: 'privacy', text: 'Use a test password only. Do not enter your real account password on untrusted sites.', tone: 'neutral' },
    ];
  }

  const suggestions = [];
  if (analysis.length < 12) {
    suggestions.push({ id: 'length', text: `Increase length to at least 12 characters (currently ${analysis.length}). Longer passphrases are usually stronger.`, tone: 'warn' });
  }
  if (!analysis.hasUppercase) suggestions.push({ id: 'upper', text: 'Add uppercase letters (A-Z) to increase character variety.', tone: 'warn' });
  if (!analysis.hasLowercase) suggestions.push({ id: 'lower', text: 'Add lowercase letters (a-z) to increase character variety.', tone: 'warn' });
  if (!analysis.hasNumbers) suggestions.push({ id: 'number', text: 'Add numbers (0-9) so the password is less predictable.', tone: 'warn' });
  if (!analysis.hasSymbols) suggestions.push({ id: 'symbol', text: 'Add symbols (!@#$, etc.) to expand the possible character space.', tone: 'warn' });
  if (analysis.commonPattern) suggestions.push({ id: 'common', text: 'Avoid common words or familiar password patterns (for example "password", "admin", or "qwerty").', tone: 'warn' });
  if (analysis.repeatedPattern) suggestions.push({ id: 'repeat', text: 'Avoid repeated characters or patterns like "aaa" or "111".', tone: 'warn' });
  if (analysis.sequentialPattern) suggestions.push({ id: 'sequence', text: 'Avoid sequences like "abc", "123", or keyboard runs like "qwerty".', tone: 'warn' });

  if (analysis.categories >= 3 && analysis.length >= 12 && !analysis.commonPattern && !analysis.repeatedPattern && !analysis.sequentialPattern) {
    suggestions.push({ id: 'good', text: 'This password shows good variety and no obvious patterns. For real accounts, also avoid personal info and reuse.', tone: 'good' });
  } else if (suggestions.length === 0) {
    suggestions.push({ id: 'ok', text: 'No major weaknesses detected by these checks. Consider making it longer for extra margin.', tone: 'good' });
  }

  // Keep suggestions specific and limited
  return suggestions.slice(0, 5);
}

export function ImprovementSuggestions({ analysis, isEmpty }) {
  const suggestions = buildSuggestions(analysis, isEmpty);

  return (
    <div className="psc-suggestions">
      <div className="psc-section-head">
        <h3 className="psc-section-title">How to improve your password</h3>
      </div>
      <ul className="psc-suggestions-list">
        {suggestions.map((s) => (
          <li key={s.id} className={`psc-suggestion-item is-${s.tone}`}>
            <span className="psc-suggestion-dot" aria-hidden="true" />
            <span className="psc-suggestion-text">{s.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
