Totodile Pocket Pal v4.5 - Weather Personality

1. Export Totodile's save and back up the working v4.4.2 GitHub repository. Do not clear site data.
2. Upload weather-personality-v45.js to the repository root.
3. In index.html, add this line AFTER accordion-v442.js?v=442, BEFORE </body>:
   <script src="weather-personality-v45.js?v=450"></script>
   Keep all other script tags and their order unchanged.
4. Commit, wait for GitHub Pages deployment and refresh.

The Habitat tab gets a NEW collapsible Weather Personality section directly below Riverside Weather. It starts closed and remembers its open/closed state. Press Play in the Weather to see Totodile jump in rain puddles, bask in sunshine, or chase drifting leaves according to the current simulated weather. Optional automatic reactions occur about every 35-55 seconds while the Habitat tab is visible. Counts and preferences save in a new localStorage key, totodile-pocket-weather-personality-v45. Existing weather controls, decoration layout, care, XP, journal, training and other save keys remain unchanged.

This uses a temporary sprite overlay and visual effects rather than new sprite frames. Avoid triggering another animation during the short weather reaction. Full browser testing remains necessary.

Test: new section collapses and remembers its state; each weather mode produces the correct reaction; auto on/off; counts survive reload; old features still work.
