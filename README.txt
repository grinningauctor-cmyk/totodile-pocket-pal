Totodile Pocket Pal v4.20 - Journal and Complete Save/Restore (test build)

1. Export a fresh Complete Save and back up the working v4.19 repository before updating.
2. Replace existing journal-v33.js, complete-save-v47.js and interactive-care-v417.js with the three files here.
3. Keep their original script order in index.html; change only cache parameters to ?v=4200 for all three.
4. Do not add any new script tags. Commit, wait for deployment and hard-refresh.
5. Test successful and canceled care activities, journal tabs and achievements, export, backup preview, restore with a disposable test save, old backups, and all existing features.

IMPORTANT: A restore is consequential. Download and retain a verified Complete Save before testing. The updated restore requests a second pre-restore backup and preserves keys missing from older backups, but browser download completion cannot be guaranteed. Test on a separate browser profile if possible.

Rollback: restore the three previous scripts and cache parameters; do not clear browser storage.
