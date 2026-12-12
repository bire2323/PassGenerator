import { RefreshIcon } from './Icons';

export function GenerateButton({ onClick }) {
  return (
    <button type="button" className="spg-generate-btn" onClick={onClick} aria-label="Generate password">
      <span className="spg-generate-btn-inner">
        <RefreshIcon size={16} className="spg-generate-icon" />
        <span className="spg-generate-text">GENERATE PASSWORD</span>
      </span>
    </button>
  );
}
