import { useMemo, useState, useCallback } from 'react';
import { calculatePasswordStrength } from '../utils/calculatePasswordStrength';

export function usePasswordStrength() {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const result = useMemo(() => calculatePasswordStrength(password), [password]);

  const clear = useCallback(() => {
    setPassword('');
  }, []);

  const toggleVisibility = useCallback(() => {
    setVisible((v) => !v);
  }, []);

  return {
    password,
    setPassword,
    visible,
    toggleVisibility,
    clear,
    result,
    analysis: result.analysis,
    isEmpty: password.length === 0,
  };
}
