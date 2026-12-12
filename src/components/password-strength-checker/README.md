# SECUREPASS Password Strength Checker Module

A self-contained React module that analyzes password strength locally in the browser and provides real-time feedback.

## What it does

- Live password strength assessment as the user types (no submit button)
- Five-segment strength indicator with levels: VERY WEAK, WEAK, FAIR, GOOD, STRONG
- Local analysis of:
  - Length
  - Uppercase / lowercase / numbers / symbols
  - Common password patterns
  - Repeated-character patterns
  - Sequential-character patterns
- Contextual improvement suggestions based on detected weaknesses
- Show/hide password visibility and clear action
- Neutral empty state (no misleading score before input)

## Privacy and security (important)

- **All analysis happens locally in the browser.**
- Entered passwords are **never** sent to a backend.
- Entered passwords are **never** stored in localStorage/sessionStorage/cookies.
- Passwords are **never** logged to the console or sent to analytics.
- The Clear button removes the input from component state.
- This tool provides a **heuristic estimate only**. It does **not** guarantee security and does **not** check breach databases.
- **Use test passwords only** when evaluating this tool on untrusted sites.

## Folder contents

```
password-strength-checker/
  components/      PasswordInput, StrengthIndicator, PasswordAnalysis, ImprovementSuggestions
  hooks/           usePasswordStrength
  utils/           calculatePasswordStrength, analyzePasswordPatterns
  styles/          password-strength-checker.css
  PasswordStrengthChecker.jsx
  index.js
  README.md
```

## Requirements

- React 18+ (works with React 19)
- Tailwind CSS v4 in the host app (module ships its own scoped CSS; host should have Tailwind configured)
- Modern browser (no special APIs required beyond standard JS)

No external icon library required.

## Usage

```jsx
import { PasswordStrengthChecker } from './components/password-strength-checker';

export default function App() {
  return <PasswordStrengthChecker />;
}
```

### With props

```jsx
<PasswordStrengthChecker
  showAnalysis={true}
  showSuggestions={true}
  showVisibilityToggle={true}
/>
```

## Props

| Prop | Type | Default | Description |
|---|---|---:|---|
| `showAnalysis` | `boolean` | `true` | Shows the detailed analysis checklist. |
| `showSuggestions` | `boolean` | `true` | Shows contextual improvement suggestions. |
| `showVisibilityToggle` | `boolean` | `true` | Shows show/hide password button. |
| `className` | `string` | `""` | Extra class for layout/styling hooks. |

## Scoring model (transparent heuristic)

`calculatePasswordStrength.js` uses a documented heuristic score (0-100 mapped to 5 levels):

- **Length contribution** (up to 35 pts): longer passwords score higher (length alone is not enough)
- **Character diversity** (up to 20 pts): uppercase/lowercase/numbers/symbols categories
- **Estimated entropy** (up to 25 pts): based on `length * log2(estimated pool size)`
- **Penalties**: common patterns (-35), repeated chars (-15), sequential chars (-15), predictable constructions/very short inputs (additional penalties)

Levels:
- 0-19: VERY WEAK
- 20-39: WEAK
- 40-59: FAIR
- 60-79: GOOD
- 80-100: STRONG

This is an estimate, not a formal security proof.

## Styling / customization

- Edit `styles/password-strength-checker.css` (all selectors prefixed with `psc-`).
- Adjust heuristics in `utils/calculatePasswordStrength.js`.
- Adjust pattern checks in `utils/analyzePasswordPatterns.js`.

## Tailwind notes

- Built/tested with Tailwind CSS v4.
- Module imports its own CSS file.
- If your Tailwind config scans content, include:
  `./src/components/password-strength-checker/**/*.{js,jsx,ts,tsx}`
