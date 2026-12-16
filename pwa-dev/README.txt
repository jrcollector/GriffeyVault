The Griffey Vault DEV 1.9.3 — Step 169 Home / Away foundation
Baseline: v1.9.2.1. Production remains unchanged.
Upload all ten files to pwa-dev/ in one commit; do not overwrite production.
Permanent manifest identity: /GriffeyVault/pwa-dev/
Use Application Management to install the controlled update and verify v1.9.3.
Home retains all existing navigation and functionality. Away is a separate read-only Cards workspace with Acquisition Targets, Wishlist, Missing Cards and Ownership Lookup, consolidated exact card identities, independent grading variations, quantities by location, unit estimates and target prices, search, filters, sorting and image detail viewing.
Home/Away choice is stored per device. Existing data and association keys are unchanged. Missing cards are determined by the total quantity for the exact identity, not by one zero-quantity duplicate row. Where multiple unit estimates differ, the estimate is shown as a range.
Away uses cached collection data and existing on-demand session thumbnail caching. Persistent offline imagery, preparation scopes and cache management are planned for v1.9.4. No persistent offline-ready claim is made in this release.
Return Home to synchronize or manage data. No Excel or Google Drive file changes, data reset or migration are needed.
