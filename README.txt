Totodile Pocket Pal v4.14 - Habitat-only Decorations Fix

1. Make a Complete Save backup first.
2. Upload habitat-only-v414.js to your GitHub repository root.
3. In index.html, add AFTER wildlife-v413.js?v=4130 and BEFORE </body>:
   <script src="habitat-only-v414.js?v=4140"></script>
4. Commit, wait for GitHub Pages deployment, then hard-refresh.

This hides original Riverside Decorations and seasonal decorations (plus seasonal scenery/particles and wildlife) only while the #underwaterScene fishing or treasure game is active. When the game ends or you exit, the habitat returns to its previous appearance. This patch changes display only, not localStorage, item ownership, positions, rewards, or game mechanics.

Tests: Place a snowy pinecone and an original decoration; launch Fishing; verify neither appears; exit; verify both return to their saved spots; repeat Treasure Hunt; reload; verify all decorations still work.
