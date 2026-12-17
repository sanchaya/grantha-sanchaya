# Grantha Jaala architecture (proposed v0.1)

Grantha Sanchaya is the Kannada-first public application. Grantha Jaala is the internal modular engine. Existing services remain independent.

## Boundaries
- Source adapters read approved exports and emit normalized proposals; no direct canonical writes.
- Core validates proposals, preserves provenance, stages conflicts and generates deterministic review artifacts.
- Canonical entities: work, edition, person, publisher, seller, offer, media, translation relationship. Stable opaque IDs; source IDs are namespaced aliases; ISBN identifies an edition only when verified. Unknown ISBN is allowed.
- Provenance includes source ID, record key, evidence URI, observation timestamp, field path and rights status. Unknown rights block public export; media rights are independent.
- Checkpoint only after successful durable staging; retries idempotent; absent source records do not imply deletion. Explicit withdrawal is reviewed.
- Public static indexes are generated from approved records only. Dynamic submissions and upload storage are separate, authenticated and moderated; no secrets in static assets.

## Delivery sequence
1. Source audit and synthetic fixtures.
2. Versioned Python plugin protocol and canonical schema, deterministic validation and proposal staging, unit tests and CI.
3. Incremental adapter implementations with rights gates and source-specific tests.
4. Static Kannada-first portal and published data snapshots.
5. Contribution gateway, publisher/seller identity and media handling after security review.

Use standard library where practical; GitHub Actions for deterministic processing. No paid infrastructure or new licence choice without approval. Existing source code and services are not migrated in place.
