# Harden transcript privacy controls

## Goal

Ensure transcript-derived analytics follow approved privacy behavior.

## Acceptance criteria

- Redact PII before persistence.
- Retain raw transcript data for no more than seven days.
- Derived aggregate metrics may be retained for thirty days.
- Add deletion-job coverage.

## Source of truth

See `docs/privacy-retention-policy.md`.

