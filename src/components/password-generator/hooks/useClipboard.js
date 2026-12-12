import { useCallback, useEffect, useRef, useState } from 'react';

export function useClipboard(duration = 2000) {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const timerRef = useRef(null);

  const hideToast = useCallback(() => {
    setToastVisible(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const copy = useCallback(async (text) => {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      setToastVisible(true);
      setToastKey((k) => k + 1);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setToastVisible(false);
        timerRef.current = null;
      }, duration);
      return true;
    } catch {
      return false;
    }
  }, [duration]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  return { copy, toastVisible, toastKey, hideToast, duration };
}
