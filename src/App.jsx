import { PasswordGenerator } from './components/password-generator';

function LockMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.2 10V7.6a4.8 4.8 0 1 1 9.6 0V10" stroke="#10B981" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="5.2" y="10" width="13.6" height="10" rx="2.4" stroke="#10B981" strokeWidth="1.7" />
      <circle cx="12" cy="15" r="1.1" fill="#10B981" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="ambient ambient-emerald" aria-hidden="true" />
      <div className="ambient ambient-indigo" aria-hidden="true" />

      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand-block">
            <span className="brand-icon" aria-hidden="true">
              <LockMark />
            </span>
            <span className="brand-name">
              <span className="brand-secure">SECURE</span>
              <span className="brand-pass">PASS</span>
            </span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-sub">Smart Password Generator</span>
          </div>

          <div className="nav-right">
            <div className="status-pill" aria-label="Secure generation status">
              <span className="status-dot" aria-hidden="true" />
              <span className="status-text">Secure Generation</span>
            </div>
            <div className="avatar" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="#9AA8B9" strokeWidth="1.5" />
                <path d="M5 19.2c0-3 2.8-5.2 7-5.2s7 2.2 7 5.2" stroke="#9AA8B9" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <main className="main-stage">
        <div className="content-wrap">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            CLIENT-SIDE SECURE GENERATION
          </p>
          <PasswordGenerator
            defaultLength={16}
            minLength={4}
            maxLength={32}
            showHeader={true}
            showStrength={true}
            onPasswordChange={() => { }}
          />
          <p className="footnote">Generated locally in your browser using the Web Crypto API.</p>
        </div>
      </main>
    </div>
  );
}
