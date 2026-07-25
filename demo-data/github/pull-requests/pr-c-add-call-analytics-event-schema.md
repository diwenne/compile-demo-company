# Add call analytics event schema

## Summary

Introduces an event contract for passing call analytics data between services.

## Changes

- Adds a versioned `CallAnalyticsEvent`.
- Includes account, call, duration, sentiment, topics, and processing time.
- Adds runtime validation for required fields.

## Open question

This PR defines the transport contract but does not show how upstream services
produce it or whether transcript text is persisted elsewhere.

