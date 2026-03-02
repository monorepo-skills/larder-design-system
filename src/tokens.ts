export const tokens = {
  color: {
    brand: '#1f7a4d',
    onBrand: '#ffffff',
    text: '#1b1f1d',
    muted: '#5c6560',
    surface: '#ffffff',
    danger: '#b42318',
  },
  space: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px' },
  radius: { sm: '4px', md: '8px', lg: '16px' },
};

export type Tokens = typeof tokens;

export const darkTokens: Tokens = {
  ...tokens,
  color: {
    brand: '#4cc38a',
    onBrand: '#0b1410',
    text: '#e7ece9',
    muted: '#9aa59f',
    surface: '#141a17',
    danger: '#f97066',
  },
};
