Totodile Pocket Pal v4.18 - Habitat Decorations Cleanup (test build)

IMPORTANT: Export Complete Save and back up the working v4.17.1 repository before changing files.

1. Replace these THREE files in your GitHub repository with the ZIP versions:
   decor-v41.js
   seasonal-treasures-v49.js
   seasonal-interactions-v410.js
2. In index.html, update their existing script URLs (do not add duplicate lines):
   <script src="decor-v41.js?v=4180"></script>
   <script src="seasonal-treasures-v49.js?v=4180"></script>
   <script src="seasonal-interactions-v410.js?v=4180"></script>
3. REMOVE the script tag for habitat-only-v414.js?v=4140. Its CSS visibility rule is now inside decor-v41.js. Leave the old file in the repository for rollback if desired.
4. Keep all other script tags and their order unchanged. Commit, wait for deployment and hard-refresh.

Changes: same saved keys and inventory, interrupted Riverside drag saves position, seasonal sprites have stable IDs for correct interaction mapping, automatic curiosity no longer rebuilds its menu every 45 seconds, and habitat-only visibility CSS is merged into original decorations. Underwater-v36.js is unchanged. No progress is intentionally reset.

Test: both decoration types unlock/place, dragging and arrow movement, tap correct seasonal reaction, automatic curiosity, Fishing/Treasure visibility, return and reload saved positions, other features.
Rollback: restore the three previous JS versions and restore habitat-only-v414.js script tag. Do not clear browser data.
