# Add redacted, expiring transcript analytics

## Summary

Implements account analytics while applying the approved privacy and retention
policy.

## Changes

- Redacts PII before temporary transcript persistence.
- Expires temporary transcript data after seven days.
- Stores derived metrics for thirty days.
- Uses the scheduled deletion job for expired transcript data.

## Testing

- Covers PII redaction.
- Covers raw and derived retention deadlines.
- Covers deletion of expired records.

