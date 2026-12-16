The Griffey Vault DEV 1.9.2 — Step 166 Gallery, thumbnails and image coverage
Baseline: v1.9.1.3. Production remains unchanged.
Upload all ten files to pwa-dev/ in one commit; never overwrite production.
Permanent manifest identity: /GriffeyVault/pwa-dev/
Install the controlled update and verify v1.9.2.
Cards and SLU each have a Gallery view. Table thumbnails are optional (off by default), separately remembered per collectible type. Gallery pages contain up to 24 records.
Coverage counts reflect descriptive and collectible scope filters before the image filter; personal and reference counts can overlap. Existing collection metrics retain their original meaning. Shared card references are counted for applicable grading variations; personal images take display priority.
Gallery thumbnails load on demand with three concurrent requests and a bounded in-memory cache. Persisted offline image preparation is not part of this release. Use Refresh All Data to authorize Drive if needed.
Test both galleries, card and SLU filtering, sorting, paging, optional thumbnails, image details, coverage, Wishlist targets, and existing data synchronization on Windows and iPhone.
No Google Drive configuration, connection, cache or data reset is required.
