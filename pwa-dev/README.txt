The Griffey Vault DEV 1.9.3.3 — Step 169 responsive primary navigation
Baseline: v1.9.3.2. Production remains unchanged.
Upload all ten files to pwa-dev/ in one commit; do not overwrite production.
Permanent manifest identity: /GriffeyVault/pwa-dev/
Use Application Management to install the controlled update and verify v1.9.3.3.
Home retains all existing navigation and functionality. Away is a separate read-only Cards workspace with Acquisition Targets, Wishlist, Unowned Cards and Ownership Lookup, consolidated exact card identities, independent grading variations, quantities by location, unit estimates and target prices, search, filters, sorting and image detail viewing.
Home/Away choice is stored per device. Existing data and association keys are unchanged. Unowned cards are determined by the total quantity for the exact identity, not by one zero-quantity duplicate row. Where multiple unit estimates differ, the estimate is shown as a range.
Away uses cached collection data and existing on-demand session thumbnail caching. Persistent offline imagery, preparation scopes and cache management are planned for v1.9.4. No persistent offline-ready claim is made in this release.
Return Home to synchronize or manage data. No Excel or Google Drive file changes, data reset or migration are needed.

CSM-UX01: Ownership labels now use Unowned throughout Home and Away, including Analytics exports and Valuation review categories. Internal keys and actual missing-record/file warnings remain unchanged. Away ownership searches distinguish Owned from Unowned; legacy missing searches remain accepted.

CSM-UX02–04: Icon-based Home/Away selector; six collapsible Data Management sections with per-device preferences, visible synchronization and Excel review, return to top only after successful consolidated refresh, automatic reveal for setup and failures; concise contextual guidance throughout Home and Away. All existing data files, identities, synchronization protections and external service configuration remain unchanged.
Design principle: show necessary actions, results, warnings and status feedback; keep nonessential explanations available on demand.

CSM-UX05: Desktop Home navigation retains the six text tabs. Phone-width layouts use six inline SVG icons on one row with 44px minimum touch targets, existing active palette styling, accessible full labels, and Wishlist review counts. Landscape touch layouts up to 1000px also use icons. On an exceptionally narrow viewport the one row scrolls horizontally instead of wrapping. Away navigation, storage, and sync are unchanged.
