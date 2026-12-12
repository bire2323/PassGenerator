# SECUREPASS Password Generator Module

A self-contained, client-side React password generator module with a premium dark cybersecurity UI. It generates cryptographically secure random passwords using the browser Web Crypto API and provides copy-to-clipboard feedback.

## What it does

- Generates secure random passwords (`window.crypto.getRandomValues`) with rejection sampling (no modulo bias)
- Supports configurable length (default 8-32)
- Toggles for uppercase, lowercase, numbers, and symbols
- Guarantees at least one character from each enabled category
- Shuffles password characters to avoid predictable placement
- Shows an estimated strength indicator (label + 5-segment meter)
- Copies password to clipboard with a bottom-right toast notification
- Works as a portable module with local state only

## Folder contents

```
password-generator/
  components/        UI building blocks
  hooks/             usePasswordGenerator, useClipboard
  utils/             generation, strength, character sets
  styles/            module-scoped CSS
  PasswordGenerator.jsx
  index.js
  README.md
```

## Requirements

- React 18+ (works with React 19)
- Tailwind CSS v4 in the host app (the module uses Tailwind-friendly class structure and ships its own CSS; host must have Tailwind configured/imported)
- Modern browser with:
  - `window.crypto.getRandomValues()` (secure generation)
  - `navigator.clipboard.writeText()` (copy; requires secure context: HTTPS or localhost)

### Icon dependency

No external icon library is required. Icons are inline SVG React components inside the module.

## Installation / integration

1. Copy the entire `password-generator` folder into your React project (for example `src/components/password-generator`).
2. Ensure Tailwind CSS is installed and active in your app.
3. Ensure the font families used by the design are available (the module imports Inter and JetBrains Mono via Google Fonts in its CSS). You can also load them globally yourself.
4. Import and render the component.

### Basic usage

```jsx
import { PasswordGenerator } from './components/password-generator';

export default function App() {
  return (
    <PasswordGenerator />
  );
}
```

### With props

```jsx
import { PasswordGenerator } from './components/password-generator';

export default function SecurityPage() {
  return (
    <PasswordGenerator
      defaultLength={16}
      minLength={8}
      maxLength={32}
      showHeader={true}
      showStrength={true}
      onPasswordChange={(password) => {
        // handle password in parent if needed
        console.log('Password changed');
      }}
    />
  );
}
```

> Note: Avoid logging real passwords in production. The example above is for integration only.

## Props

| Prop | Type | Default | Description |
|---|---|---:|---|
| `defaultLength` | `number` | `16` | Initial password length (clamped to min/max). |
| `minLength` | `number` | `8` | Minimum allowed length. |
| `maxLength` | `number` | `32` | Maximum allowed length. |
| `showHeader` | `boolean` | `true` | Shows the module title/subtitle. |
| `showStrength` | `boolean` | `true` | Shows the 5-segment strength indicator. |
| `onPasswordChange` | `(password: string) => void` | `undefined` | Called whenever the generated password changes. |
| `className` | `string` | `""` | Extra class on the module root for layout adjustments. |

The component works with no props.

## Customization

- **Styling:** Edit `styles/password-generator.css`. All selectors are prefixed with `spg-` to reduce collisions.
- **Colors/spacing:** Adjust CSS custom properties at the top of `password-generator.css` and component rules below.
- **Character sets:** Edit `utils/characterSets.js` to change symbol sets or labels.
- **Strength rules:** Edit `utils/calculatePasswordStrength.js`.
- **Layout:** Wrap `<PasswordGenerator />` in your own container or pass `className`.

## Tailwind CSS notes

- Built and tested with **Tailwind CSS v4** (`@tailwindcss/vite` setup).
- The host app should include Tailwind (e.g. `@import "tailwindcss";` in your global CSS).
- The module also ships plain CSS (`styles/password-generator.css`) imported by `PasswordGenerator.jsx`, so the core look does not depend on Tailwind utility generation.
- If your Tailwind setup uses content scanning, ensure it includes the module path (example):  
  `@source "./src/components/password-generator/**/*.{js,jsx,ts,tsx}";`

## Browser support / API notes

- **Web Crypto API:** Required for secure randomness. Generation uses `window.crypto.getRandomValues()`.
- **Clipboard API:** `navigator.clipboard.writeText()` works in secure contexts (HTTPS/localhost) and may require user permission depending on browser.
- If clipboard access fails, the module handles the error gracefully (no crash).

## Security & privacy

- Passwords are generated locally in the browser.
- No passwords are sent to any server.
- No passwords are stored in localStorage/sessionStorage/cookies.
- No analytics or logging of generated passwords.
- Strength meter is an estimate, not a formal security audit.
