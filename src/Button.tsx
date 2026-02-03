import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { tokens } from './tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  children: ReactNode;
}

const variants: Record<ButtonVariant, CSSProperties> = {
  primary: { background: tokens.color.brand, color: tokens.color.onBrand, border: 'none' },
  secondary: { background: 'transparent', color: tokens.color.brand, border: `1px solid ${tokens.color.brand}` },
  ghost: { background: 'transparent', color: tokens.color.text, border: 'none' },
};

export function Button({ variant = 'primary', loading = false, disabled, children, style, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-variant={variant}
      style={{
        padding: `${tokens.space[2]} ${tokens.space[4]}`,
        borderRadius: tokens.radius.md,
        font: 'inherit',
        cursor: 'pointer',
        ...variants[variant],
        ...style,
      }}
    >
      {loading ? <span role="progressbar" aria-label="Loading" /> : children}
    </button>
  );
}
