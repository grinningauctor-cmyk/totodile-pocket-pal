Totodile Pocket Pal v4.2 - Habitat Interactions

1. Export Totodile's save and download a backup of your working v4.1 GitHub repository.
2. Upload habitat-interactions-v42.js to the repository root.
3. In index.html, add this script line immediately AFTER the existing decor-v41.js?v=410 line:
   <script src="habitat-interactions-v42.js?v=420"></script>
   Keep all other script tags and their existing order. Place before </body>.
4. Commit, wait for GitHub Pages deployment, then reload.

Totodile can now investigate placed decorations. Tap any placed decoration to trigger a short approach, playful visual effect, and description. Automatic exploration is on by default, occurs roughly every 22-36 seconds while Habitat is open, and can be disabled. Interaction count and preference save in localStorage key totodile-pocket-interactions-v42. Existing decorations, positions, rewards, stats, research and journal keys are untouched.

Animations are temporary visual movements over the existing wandering sprite. They don't change the underlying pet position, so Totodile returns to his normal path afterward. No new sprite art is required.

Test: place an item, tap it, watch approach and effect; wait for automatic exploration; toggle auto off; reload; confirm XP, berries, tricks, weather and decorations still work. Browser testing remains necessary.
