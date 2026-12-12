export function GeneratorHeader() {
  return (
    <div className="spg-card-header">
      <div className="spg-card-title-row">
        <span className="spg-title-lock" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M7.2 10V7.6a4.8 4.8 0 1 1 9.6 0V10" stroke="#E8EDF4" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="5.4" y="10" width="13.2" height="9.8" rx="2.3" stroke="#E8EDF4" strokeWidth="1.6" />
            <circle cx="12" cy="14.9" r="1.1" fill="#E8EDF4" />
          </svg>
        </span>
        <h1 className="spg-title">Smart Password Generator</h1>
      </div>
      <p className="spg-subtitle">Generate secure, randomized passwords in one click</p>
    </div>
  );
}
