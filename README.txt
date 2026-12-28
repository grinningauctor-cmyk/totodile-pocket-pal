Totodile Pocket Pal v4.21.2 - Riverside Adventures Cleanup (test build)

1. Make a fresh Complete Save and keep your v4.21.1 GitHub ZIP backup.
2. Replace the existing adventures-v35.js in the repository with this file.
3. In index.html change only its existing tag to:
   <script src="adventures-v35.js?v=4212"></script>
   Keep its original position before layout-fix-v351.js and underwater-v36.js.
4. Do not remove underwater-v36.js, layout-fix-v351.js, friendship-v31.js, journal-v33.js or complete-save-v47.js.
5. Commit, wait for GitHub Pages, hard-refresh on Windows (Ctrl+Shift+R).
6. Test: both games, relaxed/normal/challenge, underwater exit, inventory reward exactly once, XP and friendship once, Journal once, decoration unlocks, toy gifts, Complete Save, and reload.

The old limited Save/Import buttons are removed. Use Complete Save & Restore in Journal.
No localStorage keys are deleted or renamed. No changes to underwater-v36.js.
If anything fails, restore the previous adventures-v35.js and original script URL. Do not clear browser data.
