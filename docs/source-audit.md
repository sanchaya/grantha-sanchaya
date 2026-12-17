# Initial source audit — 2026-12-17

Read-only discovery from repository documentation; no upstream changes or data copied.

| Source | Findings | Proposed integration |
| --- | --- | --- |
| [ISBN Kannada](https://github.com/sanchaya/isbn-kannada/blob/main/README.md) | Node backend, MongoDB, Next.js | Read-only public export adapter; validate ISBN and retain source IDs. |
| [Pustaka Sanchaya](https://github.com/sanchaya/pustakasanchaya/blob/master/README.md) | Rails/MySQL; books, stores, book_stores, people, corrections; source_identifier and merged_sources | Incremental export of approved public fields; preserve legacy IDs; distinguish library links from commercial offers. |
| [Anuvada Sanchaya](https://github.com/sanchaya/anuvada-sanchaya/blob/main/README.md) | Static registry, legacy repository exists | Versioned translation relationship exports after schema and rights review. |

## Rights gates
A root LICENSE lookup returned 404 for these repositories; this does not establish absence of licensing. Inspect alternate notices and source-specific terms before redistribution. Public visibility is not permission to republish. Keep live adapters and public export disabled until rights and permitted fields are documented. Cover storage/display/redistribution requires separate permission. Exclude secrets, private contacts and moderation records. No production DB access or record-level validation performed.

## Next steps
Inspect pinned schemas/models, legacy Anuvada and Kannada Books Meta; document stable IDs, permitted fields, pagination, update/deletion semantics; build synthetic fixtures before live import.
