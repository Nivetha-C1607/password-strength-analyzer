# Project memory

## Product intent & audience

- Password Strength Analyzer web app: users paste a password and get instant strength feedback, improvement suggestions, and a stronger generated password. All analysis client-side; privacy is a core feature (no server, localStorage, DB, or console logging of passwords).

## Brand personality & voice

- Professional, security-focused, helpful. Feedback phrased as actionable suggestions.

## Visual design & UX direction

- Dark navy + purple theme (user-requested), purple-blue gradient accents, rounded glass-style cards.
- Two font families for display/body contrast; icons throughout.
- Key UI: password input with show/hide toggle, gradient progress bar with segment indicators, criteria checklist (12+ length, upper/lowercase, numbers, specials), suggestions panel, dice-style "generate strong password" button with one-click copy, crack-time estimate.
- Responsive: single-column reflow with full-width controls on mobile.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + plain HTML/CSS (no UI library).
- Security constraint: all analysis purely in browser memory; never transmit, persist, or log passwords.
- Scoring engine detects common passwords (incl. leetspeak), keyboard walks ("qwerty"), repeated characters ("aaa"), repeated blocks ("abcabc"), and years.
- Strength tiers: Weak / Medium / Strong / Very Strong.
- Generator produces random strong suggestions client-side.

## Open questions & assumptions

- Whether user wants a strength meter UI library or custom CSS long-term (currently custom).
- Purple palette was explicitly requested despite generally avoiding purple defaults; keep it unless user changes direction.
- Accessibility details (screen reader announcements for strength changes) not yet addressed.