export function CharacterOption({ option, checked, onToggle, disableOff }) {
  const id = `spg-opt-${option.key}`;
  return (
    <div className={`spg-option ${checked ? 'is-on' : ''}`}>
      <div className="spg-option-left">
        <span className="spg-option-badge" aria-hidden="true">{option.badge}</span>
        <div className="spg-option-text">
          <label className="spg-option-label" htmlFor={id}>{option.label}</label>
          <span className="spg-option-caption">{option.caption}</span>
        </div>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={`${option.label} characters`}
        className={`spg-toggle ${checked ? 'is-on' : ''}`}
        onClick={() => onToggle(option.key)}
        title={disableOff && checked ? 'At least one character type must remain enabled' : undefined}
      >
        <span className="spg-toggle-thumb" />
      </button>
    </div>
  );
}
