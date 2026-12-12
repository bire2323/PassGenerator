import './styles/password-strength-checker.css';
import { usePasswordStrength } from './hooks/usePasswordStrength';
import { PasswordInput } from './components/PasswordInput';
import { StrengthIndicator } from './components/StrengthIndicator';
import { PasswordAnalysis } from './components/PasswordAnalysis';
import { ImprovementSuggestions } from './components/ImprovementSuggestions';
import { ShieldIcon } from './components/Icons';

export function PasswordStrengthChecker({
  showAnalysis = true,
  showSuggestions = true,
  showVisibilityToggle = true,
  className = '',
  embedded = false,
}) {
  const {
    password,
    setPassword,
    visible,
    toggleVisibility,
    clear,
    result,
    analysis,
    isEmpty,
  } = usePasswordStrength();

  const content = (
    <>
      <div className="psc-card-header">
        <div className="psc-card-title-row">
          <span className="psc-title-icon" aria-hidden="true">
            <ShieldIcon size={26} />
          </span>
          <h2 className="psc-title">Password Strength Checker</h2>
        </div>
        <p className="psc-subtitle">Analyze password strength with local, real-time feedback</p>
      </div>

      <PasswordInput
        value={password}
        onChange={setPassword}
        onClear={clear}
        visible={visible}
        onToggleVisibility={toggleVisibility}
        showVisibilityToggle={showVisibilityToggle}
      />

      <StrengthIndicator result={result} isEmpty={isEmpty} />

      <div className="psc-divider" aria-hidden="true" />

      {showAnalysis && <PasswordAnalysis analysis={analysis} isEmpty={isEmpty} />}

      {showAnalysis && showSuggestions && <div className="psc-divider" aria-hidden="true" />}

      {showSuggestions && <ImprovementSuggestions analysis={analysis} isEmpty={isEmpty} />}

      <p className="psc-privacy-note">
        For safety, test with sample passwords only. This checker provides an estimate and does not verify breach exposure.
      </p>
    </>
  );

  return (
    <div className={`psc-root ${embedded ? 'is-embedded' : ''} ${className}`.trim()}>
      {embedded ? <div className="psc-embedded">{content}</div> : <div className="psc-card">{content}</div>}
    </div>
  );
}

export default PasswordStrengthChecker;
