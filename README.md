# Northstar Voice call analytics

Synthetic TypeScript call-analytics service used to demonstrate
activity-aware context compilation.

Northstar Voice is a fictional company. Every person, customer, requirement,
message, and code path in this repository is demo data.

## What the service does

The service derives account-level analytics from call transcripts:

- call counts and duration
- sentiment summaries
- topic summaries
- date-filtered analytics

The product requirement does not require permanent storage of raw transcript
bodies. Privacy and retention behavior is documented separately so proposed
implementations can be reviewed against the approved policy.

## Local development

```bash
npm install
npm test
npm run typecheck
```

See [docs/local-development.md](docs/local-development.md) for more detail.

## Demo setup

The repository contains canonical issue bodies, pull-request descriptions,
Slack conversations, roadmap notes, and release notes under `demo-data/`.

After initializing the repository and committing the default branch, use the
patches in `demo-data/github/patches/` to create three demonstration branches:

```bash
git switch -c feature/raw-transcript-persistence
git apply demo-data/github/patches/pr-a-raw-transcript-persistence.patch
git add src
git commit -m "Persist transcript records for analytics"
```

Return to the default branch before creating each additional branch. Exact
commands and suggested PR bodies are in
[demo-data/github/README.md](demo-data/github/README.md).

