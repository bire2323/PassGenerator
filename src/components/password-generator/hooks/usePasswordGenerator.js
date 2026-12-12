import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHARACTER_SETS, DEFAULT_OPTIONS } from '../utils/characterSets';
import { generatePassword } from '../utils/generatePassword';
import { calculatePasswordStrength } from '../utils/calculatePasswordStrength';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function usePasswordGenerator({
  defaultLength = 16,
  minLength = 8,
  maxLength = 32,
  onPasswordChange,
} = {}) {
  const safeMin = clamp(Number(minLength) || 8, 4, 64);
  const safeMax = Math.max(safeMin, clamp(Number(maxLength) || 32, 4, 128));
  const initialLength = clamp(Number(defaultLength) || 16, safeMin, safeMax);

  const [length, setLengthState] = useState(initialLength);
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState(() =>
    generatePassword({ length: initialLength, options: DEFAULT_OPTIONS, minLength: safeMin, maxLength: safeMax })
  );

  const strength = useMemo(() => calculatePasswordStrength(password, options), [password, options]);

  const regenerate = useCallback(() => {
    const next = generatePassword({ length, options, minLength: safeMin, maxLength: safeMax });
    setPassword(next);
    return next;
  }, [length, options, safeMin, safeMax]);

  const setLength = useCallback(
    (value) => {
      const nextLength = clamp(Number(value) || safeMin, safeMin, safeMax);
      setLengthState(nextLength);
      const next = generatePassword({ length: nextLength, options, minLength: safeMin, maxLength: safeMax });
      setPassword(next);
    },
    [options, safeMin, safeMax]
  );

  const toggleOption = useCallback(
    (key) => {
      if (!Object.prototype.hasOwnProperty.call(CHARACTER_SETS, key)) return;
      setOptions((prev) => {
        const enabledCount = Object.values(prev).filter(Boolean).length;
        if (prev[key] && enabledCount === 1) return prev;
        const nextOptions = { ...prev, [key]: !prev[key] };
        const next = generatePassword({ length, options: nextOptions, minLength: safeMin, maxLength: safeMax });
        setPassword(next);
        return nextOptions;
      });
    },
    [length, safeMin, safeMax]
  );

  useEffect(() => {
    if (typeof onPasswordChange === 'function') {
      onPasswordChange(password);
    }
  }, [password, onPasswordChange]);

  return {
    password,
    length,
    minLength: safeMin,
    maxLength: safeMax,
    options,
    strength,
    setLength,
    toggleOption,
    regenerate,
  };
}
