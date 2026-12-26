Totodile Pocket Pal v4.4 - Toy Playtime

1. Export Save and back up the working v4.3 GitHub repository before installing. Do not clear site data.
2. Upload toy-playtime-v44.js to the repository root.
3. In index.html, add this line AFTER bedtime-v43.js?v=430 and BEFORE </body>:
   <script src="toy-playtime-v44.js?v=440"></script>
   Preserve all other scripts in their current working order.
4. Commit, wait for GitHub Pages deployment and refresh.

The Habitat tab gets Toy Playtime below Habitat Discoveries. Place a Beach Ball or Rubber Duck decoration, then press the relevant play button or tap the placed toy. Totodile visually chases a rolling beach ball or splashes with the rubber duck, then returns to normal wandering. Separate play counts are saved in localStorage key totodile-pocket-toys-v44. No existing XP, friendship, berry, decoration, journal or bedtime keys are modified. The game uses existing sprites and decoration art; no additional images required.

Test: buttons disabled until toy is placed, both play animations, tapping placed toys, normal wandering afterward, counters persist after reload, all existing game features still work. Avoid starting other tricks or games during the brief toy animation. Browser testing is still needed.
