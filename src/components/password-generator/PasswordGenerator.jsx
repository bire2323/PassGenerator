import { useCallback } from 'react';
import './styles/password-generator.css';
import { usePasswordGenerator } from './hooks/usePasswordGenerator';
import { useClipboard } from './hooks/useClipboard';
import { GeneratorHeader } from './components/GeneratorHeader';
import { PasswordDisplay } from './components/PasswordDisplay';
import { StrengthIndicator } from './components/StrengthIndicator';
import { PasswordLengthSlider } from './components/PasswordLengthSlider';
import { CharacterOptions } from './components/CharacterOptions';
import { GenerateButton } from './components/GenerateButton';
import { ToastNotification } from './components/ToastNotification';

export function PasswordGenerator({
  defaultLength = 16,
  minLength = 8,
  maxLength = 32,
  showHeader = true,
  showStrength = true,
  onPasswordChange,
  className = '',
  embedded = false,
}) {
  const {
    password,
    length,
    minLength: safeMin,
    maxLength: safeMax,
    options,
    strength,
    setLength,
    toggleOption,
    regenerate,
  } = usePasswordGenerator({ defaultLength, minLength, maxLength, onPasswordChange });

  const { copy, toastVisible, toastKey, duration } = useClipboard(2000);

  const handleCopy = useCallback(() => {
    copy(password);
  }, [copy, password]);

  const content = (
    <>
      {showHeader && <GeneratorHeader />}

      <PasswordDisplay password={password} onRefresh={regenerate} onCopy={handleCopy} />

      {showStrength && <StrengthIndicator strength={strength} />}

      <div className="spg-divider" aria-hidden="true" />

      <PasswordLengthSlider
        length={length}
        min={safeMin}
        max={safeMax}
        onChange={setLength}
      />

      <div className="spg-divider" aria-hidden="true" />

      <CharacterOptions options={options} onToggle={toggleOption} />

      <div className="spg-generate-wrap">
        <GenerateButton onClick={regenerate} />
      </div>
    </>
  );

  return (
    <div className={`spg-root ${embedded ? 'is-embedded' : ''} ${className}`.trim()}>
      {embedded ? <div className="spg-embedded">{content}</div> : <div className="spg-card">{content}</div>}

      <ToastNotification
        visible={toastVisible}
        message="Copied to clipboard"
        duration={duration}
        toastKey={toastKey}
      />
    </div>
  );
}

export default PasswordGenerator;
