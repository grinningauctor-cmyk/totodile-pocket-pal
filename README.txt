Totodile Pocket Pal v4.21.3 - Journal & Scrapbook Sync

1. Export Complete Save and back up v4.21.2.
2. Replace journal-v33.js and scrapbook-v34.js in the repository with these files.
3. In index.html, update the two existing script URLs to ?v=4213; preserve their positions and order.
4. Commit, wait for GitHub Pages, hard-refresh. Do not clear site storage.

Changes: Journal dispatches totodile:journalUpdated after adding a saved entry; Scrapbook listens instead of polling every 2500 ms. Initial, pageshow and visibility-return synchronization remain. Existing storage keys, snapshots, notes and one-per-kind-per-day logic unchanged.

Test: completed care creates Journal entry and Scrapbook snapshot; canceled care does not; repeated same-day activity does not duplicate snapshot; other activities and achievements work; existing notes and snapshots persist; reload and restore a disposable save; Complete Save works; other gameplay unaffected.

Rollback: restore both previous scripts and previous script URL versions from v4.21.2 backup.
