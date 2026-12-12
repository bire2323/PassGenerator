import { EyeIcon, EyeOffIcon, XIcon } from './Icons';

export function PasswordInput({
  value,
  onChange,
  onClear,
  visible,
  onToggleVisibility,
  showVisibilityToggle = true,
}) {
  return (
    <div className="psc-input-block">
      <div className="psc-input-label-row">
        <label className="psc-label" htmlFor="psc-password-input">Enter Your Password</label>
        <span className="psc-label-meta" aria-hidden="true">Local analysis only</span>
      </div>

      <div className="psc-input-shell">
        <input
          id="psc-password-input"
          className="psc-input"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type a password to analyze"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Password to analyze"
          aria-describedby="psc-helper-text"
        />
        <div className="psc-input-actions">
          {showVisibilityToggle && (
            <button
              type="button"
              className="psc-icon-btn"
              onClick={onToggleVisibility}
              aria-label={visible ? 'Hide password' : 'Show password'}
              aria-pressed={visible}
              title={visible ? 'Hide password' : 'Show password'}
            >
              {visible ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          )}
          <button
            type="button"
            className="psc-icon-btn"
            onClick={onClear}
            aria-label="Clear password input"
            title="Clear"
            disabled={!value}
          >
            <XIcon />
          </button>
        </div>
      </div>

      <p className="psc-helper" id="psc-helper-text">
        <span className="psc-helper-dot" aria-hidden="true" />
        Analysis happens locally in your browser.
      </p>
    </div>
  );
}
