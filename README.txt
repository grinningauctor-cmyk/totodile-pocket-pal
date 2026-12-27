Totodile Pocket Pal v4.10 - Seasonal Decoration Interactions

1. Export a v4.7 Complete Save and back up the working v4.9.1 repository.
2. Upload seasonal-interactions-v410.js to your repository root.
3. Add AFTER seasonal-treasures-v49.js?v=491, before </body>:
   <script src="seasonal-interactions-v410.js?v=4100"></script>
4. Commit, wait for GitHub Pages deployment, then hard-refresh.

The new collapsible Seasonal Decoration Interactions section is in Habitat. It lists only currently placed seasonal decorations. Press a listed item, or tap its sprite without dragging, to watch Totodile approach, investigate and react. Automatic curiosity is optional and checks every 45 seconds, with a chance of a reaction when decorations are placed and the page is visible.

This update uses the existing seasonal sprites and positions, does not spend collectibles or affect XP/stats, and stores its own setting and count in totodile-pocket-seasonal-interactions-v410 (included in Complete Save).

Tests: section collapse; place a decoration and use interaction button; tap sprite; drag and Move still work; automatic curiosity toggle; reload and check count and settings; existing features still work.
