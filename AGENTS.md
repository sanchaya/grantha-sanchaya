# Grantha Sanchaya — agent context

Kannada-first open bibliographic platform and Grantha Jaala integration architecture. Follow README.md principles and roadmap. Distinguish works, editions, translations, formats, contributors, offers and media; stable identifiers, provenance, licensed covers, reviewable revisions. Use white background and Kannada/English accessibility; keep unverified submissions separate from published data.

## Context map
- `README.md`: approved project principles and roadmap; the default branch is currently a foundation.
- `.github/workflows/validate.yml`: verifies tracked JSON/Python and runs standard library tests when present; extend it incrementally as modules land.
- Use independent PRs for schema, frontend, contributions, adapters, indexing and catalogue management; agree on shared contracts before coupling changes.
- Cache public catalogue imports by source/checksum; never publish private contributor data or unlicensed covers. No paid AI dependency for ingestion. Use GitHub Pages for public discovery; deployment only after validation.

## Working rules (all projects)

- GitHub is the source of truth. Start from current default branch, check open PRs/issues and select a distinct workstream branch. Never force-push or overwrite concurrent edits. Use a separate worktree where available.
- Start with `AGENTS.md` and `sh scripts/dev-context.sh`; read only related docs, tests and source. Use `rg -l`, scoped `rg -n`, `git diff --stat`, and line ranges before whole files. Check GitHub job summaries and failed steps before full logs.
- Prefer RTK for supported, non-sensitive terminal reads when installed; use raw output for exact diffs, errors, validation and exit codes. Fall back to ordinary commands if unavailable.
- Prefer a fresh Graphify code-only graph for cross-module discovery when installed, then verify referenced paths against actual source. Never use semantic/remote extraction, external LLM proxies, or upload private data. See [development efficiency](docs/development-efficiency.md).
- Use deterministic scripts and existing GitHub Actions for repeatable validation, acquisition and release checks. Cache public dependencies and fetchable public datasets by lockfile/source version or checksum; never cache credentials, user data or live broker responses. Keep full errors available.
- Run targeted tests first, then required CI on the exact PR head/integration candidate; inspect conflicts and new changes before merging. Do not merge failed, missing or stale checks, or claim a release before verifying it. Small independent PRs; publish incremental releases through the project's existing release contract.
- Put current work, decisions, acceptance criteria, test status and blockers in the relevant GitHub issue/PR; use existing project documentation for durable decisions. Do not duplicate changing status in multiple files. Report actual SHAs, PRs, checks and blockers.
