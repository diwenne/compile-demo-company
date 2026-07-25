# GitHub demo setup

Commit the default branch before creating these branches. Each patch is
independent and should be applied from the unchanged default branch.

## Create the issues

Create three GitHub issues using the files in `issues/` as their bodies, in
numeric order so their issue numbers are predictable.

## PR A: risky implementation

```bash
git switch main
git switch -c feature/raw-transcript-persistence
git apply demo-data/github/patches/pr-a-raw-transcript-persistence.patch
git add src/analytics/transcript-store.ts
git commit -m "Persist transcript records for analytics"
```

Open the PR with `pull-requests/pr-a-persist-transcript-records.md`.

## PR B: compliant implementation

```bash
git switch main
git switch -c feature/redacted-transcript-analytics
git apply demo-data/github/patches/pr-b-redacted-expiring-analytics.patch
git add src/analytics/transcript-store.ts
git commit -m "Add redacted, expiring transcript analytics"
```

Open the PR with `pull-requests/pr-b-add-redacted-expiring-analytics.md`.

## PR C: intentionally incomplete implementation

```bash
git switch main
git switch -c feature/analytics-event-schema
git apply demo-data/github/patches/pr-c-analytics-event-schema.patch
git add src/analytics/call-analytics-event.ts
git commit -m "Add call analytics event schema"
```

Open the PR with `pull-requests/pr-c-add-call-analytics-event-schema.md`.

