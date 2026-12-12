export function PasswordLengthSlider({ length, min, max, onChange }) {
  const markers = [8, 12, 16, 20, 24, 28, 32];
  const percent = ((length - min) / (max - min)) * 100;

  return (
    <div className="spg-length">
      <div className="spg-length-header">
        <label className="spg-length-label" htmlFor="spg-length-range">Password Length</label>
        <span className="spg-length-badge" aria-hidden="true">{length}</span>
      </div>
      <div className="spg-slider-wrap">
        <input
          id="spg-length-range"
          className="spg-range"
          type="range"
          min={min}
          max={max}
          step={1}
          value={length}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Password length"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={length}
          style={{ background: `linear-gradient(90deg, #10B981 0%, #10B981 ${percent}%, #2A3645 ${percent}%, #2A3645 100%)` }}
        />
      </div>
      <div className="spg-length-markers" aria-hidden="true">
        {markers.map((m) => (
          <span key={m} className={`spg-marker ${m === length ? 'is-current' : ''}`}>{m}</span>
        ))}
      </div>
    </div>
  );
}
