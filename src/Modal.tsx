import { useEffect, useRef, type ReactNode } from 'react';
import { tokens } from './tokens';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function Modal({ open, title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !ref.current) return;
    const root = ref.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      // Query on every Tab: content can re-render and replace the focusable elements.
      const items = root.querySelectorAll<HTMLElement>(FOCUSABLE);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    root.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div role="presentation" style={{ position: 'fixed', inset: 0, background: 'rgb(0 0 0 / 40%)', display: 'grid', placeItems: 'center' }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} style={{ background: tokens.color.surface, borderRadius: tokens.radius.lg, padding: tokens.space[6], minWidth: 360 }}>
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
