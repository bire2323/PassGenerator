import { CheckIcon } from './Icons';

const TONE = {
  0: 'is-neutral',
  1: 'is-weak',
  2: 'is-weak',
  3: 'is-fair',
  4: 'is-good',
  5: 'is-strong',
};

export function StrengthIndicator({ result, isEmpty }) {
  const score = isEmpty ? 0 : result.score;
  const segments = Array.from({ length: 5 }, (_, i) => i < (isEmpty ? 0 : result.segments));
  const tone = TONE[score] || 'is-neutral';
  const label = isEmpty ? 'AWAITING INPUT' : result.label;

  return (
    <div className={`psc-strength ${tone}`} aria-live="polite">
      <div className="psc-strength-top">
        <span className="psc-strength-title">Strength Assessment</span>
        <div className="psc-strength-label-wrap">
          {!isEmpty && (
            <span className="psc-strength-check" aria-hidden="true">
              <CheckIcon size={12} />
            </span>
          )}
          <span className="psc-strength-label">{label}</span>
        </div>
      </div>
      <div className="psc-strength-segments" aria-hidden="true">
        {segments.map((active, i) => (
          <span key={i} className={`psc-segment ${active ? 'is-active' : ''}`} />
        ))}
      </div>
      <p className="psc-strength-note">
        {isEmpty
          ? 'Enter a password to see a local strength estimate.'
          : 'Estimate only. A strong score does not guarantee security or check breach exposure.'}
      </p>
    </div>
  );
}
