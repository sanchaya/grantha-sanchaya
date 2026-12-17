# Grantha Sanchaya frontend preview

Independent of Grantha Jaala backend. Browser-only prototype; all data synthetic, no seller purchase links, no uploads or persistent submissions. No paid services or DNS changes.

## Design references
- Bhasha Sanchaya: https://github.com/sanchaya/bhashasanchaya/blob/main/index.html and style.css: Noto Kannada, purple gradient (#b0327e to #4b3c9e), logo img/sanchaya-logo.png (blob 5429caf9a1c8334a7b4e3df937073240a5ec77c2). The same Sanchaya logo is referenced by Fonts Sanchaya home template: https://github.com/sanchaya/fonts/blob/main/views/home/home.ejs. Logo embedded from Bhasha repo for first-party Sanchaya preview only; no separate logo licence inferred.
- Fonts Sanchaya: catalogue search/filter toolbar and responsive cards. Live pages unavailable through web reader; repository source reviewed instead.
- White background; Noto Kannada via Google Fonts with local/system fallback; original typographic sample covers, not third-party cover scans.

## Run and test
From root: python3 -m http.server 8000, then open http://localhost:8000/portal/.
Run `node --test tests/portal.test.mjs` and `node --check portal/app.mjs`.
The workflow uploads a static preview artifact after tests pass.

## Pages deployment
The `portal/` directory is the intended static artifact, using relative asset paths and hash routes. Configure repository Pages source to GitHub Actions; the included pages.yml workflow publishes only reviewed main commits after tests; do not overwrite an existing Pages configuration. This PR does not alter Pages settings or DNS. Preview artifact can be served locally before deployment.

## Integration boundary
Replace catalog.mjs with a versioned read-only adapter for approved public edition snapshots. Keep offers separate from edition records and add field provenance, observation dates and rights metadata. Submission forms will require authenticated, moderated gateway and secure storage; this prototype intentionally transmits none of the form data.
