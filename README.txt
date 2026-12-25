Totodile Pocket Pal v3.9.3 - Exact Weather Panel Placement

The supplied daynight-v32.js creates Riverside Clock as #timePanel.
The supplied layout-fix-v351.js moves it into #habitatPanel.
This tiny add-on puts #weatherPanel directly after #timePanel, and keeps that order if another script rearranges the sections.

1. Export Save and download a GitHub repository backup.
2. Upload weather-layout-v393.js to the repository root.
3. In index.html, add this line directly AFTER the existing weather-v39.js script tag:
   <script src="weather-layout-v393.js?v=393"></script>
4. Commit, wait for GitHub Pages deployment, then refresh.
5. In Habitat, check that Friendship & Leveling -> Riverside Clock -> Riverside Weather are consecutive.

No other files, game behavior or saved data are changed.
