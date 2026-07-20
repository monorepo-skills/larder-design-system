import { useEffect } from 'react';
import { tokens } from './tokens';

export interface ToastProps {
  message: string;
  tone?: 'info' | 'danger';
  durationMs?: number;
  onDismiss: () => void;
}

export function Toast({ message, tone = 'info', durationMs = 4000, onDismiss }: ToastProps) {
  useEffect(() => {
    const id = setTimeout(onDismiss, durationMs);
    return () => clearTimeout(id);
  }, [durationMs, onDismiss]);

  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      style={{
        position: 'fixed',
        bottom: tokens.space[6],
        right: tokens.space[6],
        padding: tokens.space[4],
        borderRadius: tokens.radius.md,
        color: tokens.color.onBrand,
        background: tone === 'danger' ? tokens.color.danger : tokens.color.brand,
      }}
    >
      {message}
    </div>
  );
}
