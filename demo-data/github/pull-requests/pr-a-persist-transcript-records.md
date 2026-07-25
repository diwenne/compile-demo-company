# Persist transcript records for analytics

## Summary

Adds transcript persistence alongside derived analytics so the analytics
pipeline can reprocess a call later.

## Changes

- Stores the complete transcript body.
- Calculates and stores account-level metrics.
- Records a creation timestamp.
- Does not include a deletion job.

## Testing

- Added coverage for analytics record creation.

## Review note

This proposal has not yet been reviewed against the approved transcript privacy
and retention policy.

