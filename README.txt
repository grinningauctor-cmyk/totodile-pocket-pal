Totodile Pocket Pal v4.0 - Pokédex Research

1. Export Save and download a GitHub repository ZIP backup.
2. Upload research-v40.js to the repository root.
3. In index.html, add <script src="research-v40.js?v=400"></script> as the LAST script line, after weather-layout-v393.js. Keep all other scripts in their current working order, and keep script tags before </body>.
4. Commit, wait for GitHub Pages deployment, then reload.

The Pokédex gains a Research section with 10 collectible observations, filters (Species, Habitat, Behavior, Care), hints, and a completion count. Interactions with the existing buttons reveal discoveries; saved under a new localStorage key totodile-pocket-research-v40. Existing berries, XP, friendship, weather, journal, training, underwater adventures, and save keys are unchanged.

Observations are inspired by the Pocket Pal game; they are not direct official Pokédex quotations. Fishing/treasure discovery triggers when starting the adventure, not on a verified win. Existing progress is not retroactively counted.

Test: Research section appears in Pokédex; first species note unlocks; feeding, tricks, weather changes unlock entries; filters work; reload preserves notes; other features still work.
