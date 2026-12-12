import { CheckIcon, WarnIcon } from './Icons';

export function PasswordAnalysis({ analysis, isEmpty }) {
  const a = analysis;
  const lengthOk = a.length >= 12;
  const lengthDetail = isEmpty
    ? 'No password entered yet.'
    : a.length >= 12
      ? `${a.length} characters. Good length.`
      : `${a.length} characters. Longer passwords are generally harder to guess.`;

  const rows = [
    {
      ok: lengthOk,
      label: 'Password length',
      detail: lengthDetail,
    },
    {
      ok: a.hasUppercase,
      label: 'Uppercase letters',
      detail: a.hasUppercase ? 'Contains uppercase letters (A-Z).' : 'No uppercase letters detected (A-Z).',
    },
    {
      ok: a.hasLowercase,
      label: 'Lowercase letters',
      detail: a.hasLowercase ? 'Contains lowercase letters (a-z).' : 'No lowercase letters detected (a-z).',
    },
    {
      ok: a.hasNumbers,
      label: 'Numbers',
      detail: a.hasNumbers ? 'Contains numbers (0-9).' : 'No numbers detected (0-9).',
    },
    {
      ok: a.hasSymbols,
      label: 'Symbols',
      detail: a.hasSymbols ? 'Contains symbols (!@#$, etc.).' : 'No symbols detected (!@#$, etc.).',
    },
    {
      ok: !a.commonPattern,
      label: 'Common password patterns',
      detail: a.commonPattern
        ? 'Looks similar to a common or predictable password pattern.'
        : 'No common password pattern detected.',
      warnOnlyWhenNotEmpty: true,
    },
    {
      ok: !a.repeatedPattern,
      label: 'Repeated characters',
      detail: a.repeatedPattern
        ? 'Repeated characters or low character variety detected.'
        : 'No obvious repeated-character pattern detected.',
      warnOnlyWhenNotEmpty: true,
    },
    {
      ok: !a.sequentialPattern,
      label: 'Sequential characters',
      detail: a.sequentialPattern
        ? 'Contains a sequence like abc, 123, or qwerty.'
        : 'No obvious sequential pattern detected.',
      warnOnlyWhenNotEmpty: true,
    },
  ];

  return (
    <div className="psc-analysis">
      <div className="psc-section-head">
        <h3 className="psc-section-title">Password Analysis</h3>
        <span className="psc-section-meta">{isEmpty ? 'Waiting for input' : 'Live results'}</span>
      </div>
      <ul className="psc-analysis-list">
        {rows.map((row) => {
          const neutral = isEmpty && row.warnOnlyWhenNotEmpty;
          const ok = neutral ? false : row.ok;
          return (
            <li key={row.label} className={`psc-analysis-row ${neutral ? 'is-neutral' : ok ? 'is-ok' : 'is-warn'}`}>
              <span className={`psc-analysis-icon ${neutral ? 'is-neutral' : ok ? 'is-ok' : 'is-warn'}`} aria-hidden="true">
                {neutral ? <WarnIcon size={12} /> : ok ? <CheckIcon size={12} /> : <WarnIcon size={12} />}
              </span>
              <div className="psc-analysis-main">
                <span className="psc-analysis-label">{row.label}</span>
                <span className="psc-analysis-detail">{neutral ? 'Will check when you type a password.' : row.detail}</span>
              </div>
              <span className={`psc-analysis-state ${neutral ? 'is-neutral' : ok ? 'is-ok' : 'is-warn'}`}>
                {neutral ? '—' : ok ? 'Pass' : 'Check'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
