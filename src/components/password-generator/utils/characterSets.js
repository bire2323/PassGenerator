export const CHARACTER_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?/|~',
};

export const CHARACTER_OPTIONS = [
  { key: 'uppercase', label: 'Uppercase', caption: 'A-Z', badge: 'A' },
  { key: 'lowercase', label: 'Lowercase', caption: 'a-z', badge: 'l' },
  { key: 'numbers', label: 'Numbers', caption: '0-9', badge: '3' },
  { key: 'symbols', label: 'Symbols', caption: '!@#$', badge: '#' },
];

export const DEFAULT_OPTIONS = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};
