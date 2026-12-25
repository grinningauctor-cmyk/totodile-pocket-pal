TOTODILE POCKET PAL v3.2 - DAY/NIGHT ADD-ON

This is an additive update to your WORKING v3.1 GitHub Pages game.
It does not replace pet-v3.js, friendship-v31.js, your sprites or the habitat.

BACK UP FIRST
On GitHub, open your repository, click Code > Download ZIP, and save it as Totodile-v3.1-STABLE.zip.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload daynight-v32.js to the repository ROOT, alongside index.html, pet-v3.js and friendship-v31.js.
4. Replace the existing sw.js in the repository ROOT with the included sw.js.
5. Edit index.html (pencil icon). Near the bottom, find:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
6. Directly AFTER those lines, add:
   <script src="daynight-v32.js"></script>
7. Commit the index.html change. Wait for GitHub Pages to deploy, then reload the site.
8. Keep all existing frames/, habitat.png, manifest.webmanifest and other files unchanged.

WHAT'S NEW
- Automatically changes habitat tint based on device local time:
  Dawn 6:00-7:59, Day 8:00-16:59, Sunset 17:00-19:59, Night 20:00-5:59.
- Stars, moon and drifting fireflies at night; warm light at sunset.
- Riverside clock panel with Auto/Day/Sunset/Night/Dawn preview options.
- Optional Tuck In button uses the existing Nap action, so energy and XP mechanics remain consistent.
- Bedtime counter counts one routine per local night; previewing Night during the day does not count.
- Saves bedtime counter separately in localStorage key totodile-pocket-daynight-v32.
- Preserves original pet progress and friendship save keys, including berries, nickname, XP, tricks and daily rewards.

TEST
1. Select Night in the View dropdown and look for stars, fireflies and the moon.
2. Select Sunset, Dawn, then Auto and check that the tint changes.
3. Tap Tuck In, check the nap reaction and energy.
4. Reload and confirm nickname, berries, XP and friendship are unchanged.
5. Return to Auto for the real clock-based habitat.

TROUBLESHOOTING
If you still see the old version, wait for GitHub Pages deployment and reopen the site. On Windows use Ctrl+Shift+R.
Do not clear website data, because it contains your saved pet progress.
To roll back, remove the daynight-v32.js script line from index.html and restore your stable sw.js if desired.

This is a browser-test build. JavaScript syntax was checked but iPhone/Safari behavior has not yet been verified.
