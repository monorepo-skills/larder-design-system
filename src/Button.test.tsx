import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders the solid variant by default', () => {
    render(<Button>Checkout</Button>);
    expect(screen.getByRole('button').dataset.variant).toBe('solid');
  });

  it('is disabled while loading', () => {
    render(<Button loading>Checkout</Button>);
    expect(screen.getByRole('button')).toHaveProperty('disabled', true);
  });
});
