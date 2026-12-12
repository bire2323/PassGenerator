import { CheckIcon } from './Icons';

export function ToastNotification({ visible, message, duration, toastKey }) {
  return (
    <div className={`spg-toast-wrap ${visible ? 'is-visible' : ''}`} aria-live="polite" aria-atomic="true">
      <div className="spg-toast" role="status">
        <span className="spg-toast-icon">
          <CheckIcon size={14} />
        </span>
        <span className="spg-toast-message">{message}</span>
      </div>
      <div className="spg-toast-progress-track" aria-hidden="true">
        {visible && (
          <span
            key={toastKey}
            className="spg-toast-progress"
            style={{ animationDuration: `${duration}ms` }}
          />
        )}
      </div>
    </div>
  );
}
