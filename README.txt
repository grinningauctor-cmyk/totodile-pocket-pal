Totodile Pocket Pal v3.9 - Riverside Weather

1. Export your save and back up the working v3.8 GitHub repository.
2. Upload weather-v39.js to the repository root.
3. In index.html, add <script src="weather-v39.js?v=390"></script> after the existing training-v38.js line. Keep every existing script tag.
4. Commit, wait for deployment and reload the website.

The Habitat tab gets a Riverside Weather selector: Auto, Sunshine, Rainstorm, Breezy leaves. Auto cycles through the three weather scenes every 6 minutes; it does not retrieve real-world forecasts. Sunshine adds warm light, rain adds clouds, falling raindrops and puddles, and breeze adds drifting leaves. Effects are visual and do not change pet stats. Weather choice persists under a new localStorage key, totodile-pocket-weather-v39. All existing saves and day/night behavior remain unchanged.

Test: all three manual modes, Auto, saved selection on reload, day/night, underwater games, and existing XP, berries, journal and tricks. No browser test has been performed yet.
