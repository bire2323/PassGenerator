# SECUREPASS — Modular Password Utility (React)

SECUREPASS is a premium dark cybersecurity-styled React app containing two independent, reusable tools:

1. **Password Generator** (`src/components/password-generator`)
2. **Password Strength Checker** (`src/components/password-strength-checker`)

Both tools run locally in the browser and are designed as portable modules.

## Features

### 1. Smart Password Generator
- Cryptographically secure generation using `window.crypto.getRandomValues()`
- Rejection sampling (no modulo bias)
- Length control (configurable; app uses 4-32)
- Uppercase/lowercase/numbers/symbols toggles
- Guarantees at least one char per enabled category
- Strength indicator (estimate)
- Copy to clipboard with toast feedback

### 2. Password Strength Checker
- Real-time local analysis as user types
- 5-segment strength meter (VERY WEAK to STRONG)
- Checks length, character variety, common patterns, repeated chars, sequences
- Contextual improvement suggestions
- Show/hide and clear controls
- Privacy-first: no network/storage/logging of entered passwords

## Run locally

```bash
npm install
npm run dev
```

## Build / lint

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
  components/
    password-generator/          # independent reusable module
    password-strength-checker/   # independent reusable module
  App.jsx                        # integrates both modules with tab switcher
  index.css                      # app shell styles
  main.jsx
```

## Using the modules separately

### Password Generator

```jsx
import { PasswordGenerator } from './components/password-generator';

export default function Page() {
  return <PasswordGenerator defaultLength={16} minLength={8} maxLength={32} />;
}
```

See full docs: `src/components/password-generator/README.md`

### Password Strength Checker

```jsx
import { PasswordStrengthChecker } from './components/password-strength-checker';

export default function Page() {
  return <PasswordStrengthChecker showAnalysis={true} showSuggestions={true} />;
}
```

See full docs: `src/components/password-strength-checker/README.md`

## Security & privacy notes

- Password generation uses the Web Crypto API locally.
- Password strength checking is performed locally in the browser.
- No passwords are sent to a server.
- No passwords are stored in localStorage/sessionStorage/cookies.
- No passwords are logged to console or analytics.
- Strength scores are heuristic estimates, not guarantees.
- The checker does not perform breach-database lookups.
- Use test passwords only when evaluating the checker on untrusted sites.

## Tech stack

- React 19
- Vite
- Tailwind CSS v4 (project setup) + module-scoped CSS files
