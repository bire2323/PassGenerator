import { CopyIcon, RefreshIcon } from './Icons';

export function PasswordDisplay({ password, onRefresh, onCopy }) {
  return (
    <div className="spg-password-display">
      <div className="spg-password-value" aria-label="Generated password" role="textbox" aria-readonly="true" tabIndex={0}>
        <span className="spg-password-text">{password}</span>
      </div>
      <div className="spg-password-actions">
        <button
          type="button"
          className="spg-icon-btn"
          onClick={onRefresh}
          aria-label="Generate a new password"
          title="Regenerate password"
        >
          <RefreshIcon />
        </button>
        <button
          type="button"
          className="spg-icon-btn"
          onClick={onCopy}
          aria-label="Copy password to clipboard"
          title="Copy password"
        >
          <CopyIcon />
        </button>
      </div>
    </div>
  );
}
