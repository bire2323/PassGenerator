export function PasswordLengthSlider({ length, min, max, onChange }) {
  const base = [4, 8, 12, 16, 20, 24, 28, 32];
  const markers = [...new Set([min, ...base, max])]
    .filter((m) => m >= min && m <= max)
    .sort((a, b) => a - b);
  const displayMarkers = markers.length >= 2 ? markers : [min, max].filter((v, i, arr) => arr.indexOf(v) === i);
  const range = Math.max(1, max - min);
  const percent = ((length - min) / range) * 100;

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
        {displayMarkers.map((m) => (
          <span key={m} className={`spg-marker ${m === length ? 'is-current' : ''}`}>{m}</span>
        ))}
      </div>
    </div>
  );
}
