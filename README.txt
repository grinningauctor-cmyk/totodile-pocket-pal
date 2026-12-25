TOTODILE POCKET PAL v3.5.1 - MOVING TARGET & LAYOUT FIX

WHY THE BUG HAPPENED
The fishing/treasure markers were inserted into the habitat, but their CSS was scoped under the Riverside Adventures panel. They therefore did not receive absolute positioning, making them appear stationary near the upper-left. This patch corrects that selector.

BACKUP FIRST
GitHub repository > Code > Download ZIP. Save as Totodile-v3.5-BACKUP.zip.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload layout-fix-v351.js to the ROOT alongside adventures-v35.js.
4. Replace sw.js with the included sw.js.
5. Edit index.html. Add the final script line AFTER all your existing scripts:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
   <script src="daynight-v32.js"></script>
   <script src="journal-v33.js"></script>
   <script src="scrapbook-v34.js"></script>
   <script src="adventures-v35.js"></script>
   <script src="layout-fix-v351.js"></script>
6. Commit changes, wait for GitHub Pages to deploy, then reopen the site.
7. Keep all other files unchanged.

WHAT CHANGED
- Fishing and treasure markers are now absolutely positioned inside the habitat and move to different spots.
- Riverside Adventures and Save Backup controls appear only in Games.
- Friendship & Leveling is moved into Habitat.
- Riverside Clock appears immediately below Friendship & Leveling, also only in Habitat.
- All original saved progress and save keys remain unchanged.

TEST
1. Go to Games > Fishing. Targets should appear in varying positions around the habitat.
2. Try Treasure Hunt and confirm targets move too.
3. Check Riverside Adventures is absent from other tabs.
4. Check Habitat shows Friendship & Leveling, then Riverside Clock beneath it.
5. Reload and verify berries, XP, journal, notes and adventure inventory remain saved.

If the old layout remains, wait for deployment and reopen the page, or use Ctrl+Shift+R on Windows. Do not clear website data.

JavaScript syntax and ZIP integrity were checked, but browser testing is still needed.
