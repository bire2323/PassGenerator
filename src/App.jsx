import { useState } from 'react';
import { PasswordGenerator } from './components/password-generator';
import { PasswordStrengthChecker } from './components/password-strength-checker';

const LOGO_SRC = '/SECUREPASS-LOGO.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('generator');

  return (
    <div className="app-shell">
      <div className="ambient ambient-emerald" aria-hidden="true" />
      <div className="ambient ambient-indigo" aria-hidden="true" />
      <div className="page-bg-logo" aria-hidden="true">
        <img src={LOGO_SRC} alt="" className="page-bg-logo-img" />
      </div>

      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand-block">
            <img src={LOGO_SRC} alt="SECUREPASS" className="brand-logo" />
          </div>

          <div className="nav-right">
            <div className="status-pill" aria-label="Local secure processing status">
              <span className="status-dot" aria-hidden="true" />
              <span className="status-text">Local Browser Processing</span>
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
            CLIENT-SIDE SECURITY TOOLS
          </p>

          <div className="tool-shell">
            <div className="mode-tabs" role="tablist" aria-label="Password tools">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'generator'}
                aria-controls="tool-panel-generator"
                id="tool-tab-generator"
                className={`mode-tab ${activeTab === 'generator' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('generator')}
              >
                <span className="mode-tab-label">Generate Password</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'checker'}
                aria-controls="tool-panel-checker"
                id="tool-tab-checker"
                className={`mode-tab ${activeTab === 'checker' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('checker')}
              >
                <span className="mode-tab-label">Check Password</span>
              </button>
            </div>

            <div className="tool-panel">
              <div
                role="tabpanel"
                id="tool-panel-generator"
                aria-labelledby="tool-tab-generator"
                className={`tool-panel-inner ${activeTab === 'generator' ? 'is-active' : ''}`}
                hidden={activeTab !== 'generator'}
              >
                {activeTab === 'generator' && (
                  <PasswordGenerator
                    defaultLength={16}
                    minLength={4}
                    maxLength={32}
                    showHeader={true}
                    showStrength={true}
                    embedded={true}
                  />
                )}
              </div>

              <div
                role="tabpanel"
                id="tool-panel-checker"
                aria-labelledby="tool-tab-checker"
                className={`tool-panel-inner ${activeTab === 'checker' ? 'is-active' : ''}`}
                hidden={activeTab !== 'checker'}
              >
                {activeTab === 'checker' && (
                  <PasswordStrengthChecker
                    showAnalysis={true}
                    showSuggestions={true}
                    showVisibilityToggle={true}
                    embedded={true}
                  />
                )}
              </div>
            </div>
          </div>

          <p className="footnote">
            {activeTab === 'generator'
              ? 'Generated locally in your browser using the Web Crypto API.'
              : 'Password analysis runs locally in your browser. Use test passwords only.'}
          </p>
        </div>
      </main>
    </div>
  );
}
