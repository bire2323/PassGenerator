import { CheckIcon } from './Icons';

export function StrengthIndicator({ strength }) {
  const segments = Array.from({ length: 5 }, (_, i) => i < strength.segments);
  return (
    <div className="spg-strength" aria-live="polite">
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
