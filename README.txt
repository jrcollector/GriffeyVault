The Griffey Vault PRODUCTION — v1.10.2.1
Compact memorabilia layout hotfix
Upload all ten files to the repository root only in one commit.
- The Cards dashboard no longer includes the Memorabilia breakdown. The complete breakdown by type is inside the expandable Memorabilia summary. The dedicated Analytics view is unchanged.
- Search, Clear, type and ownership/gallery navigation stay visible. Additional filters, image coverage, sorting and thumbnail options are in the expandable Filters & images section. Summary and options default collapsed on mobile and expanded on desktop; explicit open preferences persist on the device. The full type breakdown defaults collapsed on both.
- No changes to collection import, Drive identity, image association or removal behavior, or offline data. Expanded Wishlist remains enabled.
- Deploy via the normal controlled update. No workbook change, data migration, or backup required for this layout-only change. Existing data and images remain intact by design.
Historical notes below; prior deployment instructions apply to earlier releases only.

The Griffey Vault — v1.10.2 PRODUCTION
Expanded Memorabilia release
Baseline: Production v1.10.0.1; accepted DEV v1.10.2.

Deploy all ten files to the repository ROOT (not pwa-dev/). Keep the existing Production installation and connections; use the normal controlled update. Update Windows and iPhone Production before adding new non-Starting-Lineup Wishlist entries; older Production releases do not accept those entries.

- Promotes the accepted expanded Memorabilia navigation, type filters, ownership views, galleries, dashboard/analytics summaries, readable Excel issue dates, valuation, reference acquisition, bulk image import, and Away lookup/offline preparation.
- Enables Wishlist additions for all unambiguous unowned memorabilia. DEV v1.10.2 can read these additions using the same validator; its new-item write guard remains disabled until its next update. Existing card and Starting Lineup keys, Google Drive schemas, names, and application identity are preserved.
- Image Backup & Recovery remains DEV-only, pending completion of recovery testing. The Production metadata backup is unchanged.
- Refresh All Data after updating to populate readable issue dates and verify the new Memorabilia view. No workbook changes requested.
- Checked: JavaScript syntax, accepted DEV parser and views matched, new Wishlist entry and acquisition history validated against both updated channels, legacy identity and existing validator compatibility, Production manifest and assets unchanged. Live device deployment and connected Google Drive writes are not verified here.

Historical notes below; prior deployment instructions only describe earlier releases.

The Griffey Vault PRODUCTION — 1.10.0.1
Memorabilia workbook compatibility hotfix
Deploy all ten files to repository root only.
Accept Product or Brand headers, optional Type, and distinct non-SLU records differentiated by Type and Notes. Starting Lineup association keys and all other functionality remain unchanged. No workbook editing required.

Historical notes below (prior deployment instructions do not apply).

The Griffey Vault — PRODUCTION 1.10.0
Step 176.5 — Consolidated release candidate
Source: accepted DEV v1.9.7.1; previous Production v1.8.8.

DEPLOYMENT
- Upload these ten files to the repository ROOT in a single commit, replacing only the ten root release files. Do not upload into, delete, or modify pwa-dev/.
- Permanent installed Production manifest ID, start URL, and scope remain /GriffeyVault/. The DEV identity remains /GriffeyVault/pwa-dev/. No reinstall or site storage reset is required for existing corrected installs.
- Production cache prefix remains griffey-pwa-prod-. DEV cache remains untouched. Production's controlled worker excludes nested DEV windows from its Production client count.
- Retain backups of the Excel workbook, Wishlist, valuation, image metadata and media. Keep existing Google Drive configuration and file IDs. Do not create replacement files or restore backups unless a verified recovery requires it. Origin-level browser storage may be shared between channels; close other windows and avoid simultaneous data writes.
- Open existing Windows Production installation online; Home > Data Management > Application Management > Check for Updates > Install Update. Verify version 1.10.0 and four-source refresh using existing data. Then install and validate the iPhone Production update. If a worker is still downloading, retry after it installs. Do not clear browser/site data. DEV should remain v1.9.7.1.
- If Production cannot update or validate, stop and report the issue. The retained v1.8.8 package is a code rollback source, but older software does not recognize exact-copy Wishlist entries and lacks newer image functions. Avoid Wishlist edits from v1.8.8; do not automatically restore stale data over newer shared Drive files.

RELEASE SCOPE
- Collectible imagery and galleries, shared/record/location/serial associations, existing imagery preservation.
- Home/Away read-only shopping workspace, cached collection and offline image preparation.
- Windows bulk image import and CSV mapping, duplicate detection, verified Drive writes and conflict recovery.
- Numbering classification, 8/25 collection and exact-copy Wishlist, serial-specific valuation evidence.
- Simplified Windows reference image acquisition, batch review and import, metadata provenance; Commons remains optional with limited coverage.
- Compact details, navigation improvements, responsive layouts, and Wishlist management.
- Accepted DEV logic copied unchanged except Production branding, channel and version strings; existing Production manifest and service worker behavior preserved (version changed only).

VALIDATION
User-confirmed DEV corrective testing 37/37, acceptance 5/5, pre-release backups 8/8 and final regression 16/16. Production package static and simulated worker validation performed prior to delivery. Live Production installation, synchronization and cross-device validation remain required. Successful automated Commons candidate retrieval remains unverified. No new feature changes, schema migration, live writes or production deployment performed during packaging.
