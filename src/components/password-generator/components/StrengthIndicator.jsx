import { CheckIcon } from './Icons';

const TONE_CLASS = {
  1: 'is-weak',
  2: 'is-weak',
  3: 'is-fair',
  4: 'is-good',
  5: 'is-strong',
};

export function StrengthIndicator({ strength }) {
  const segments = Array.from({ length: 5 }, (_, i) => i < strength.segments);
  const tone = TONE_CLASS[strength.score] || 'is-weak';
  return (
    <div className={`spg-strength ${tone}`} aria-live="polite">
      <div className="spg-strength-segments" aria-hidden="true">
        {segments.map((active, i) => (
          <span key={i} className={`spg-segment ${active ? 'is-active' : ''}`} />
        ))}
      </div>
      <div className="spg-strength-label-wrap">
        <span className="spg-strength-check">
          <CheckIcon size={13} />
        </span>
        <span className="spg-strength-label">{strength.label}</span>
      </div>
    </div>
  );
}
