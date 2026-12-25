TOTODILE POCKET PAL v3.6 - UNDERWATER ADVENTURES

This is an add-on to your working v3.5.1 GitHub Pages game.
It keeps all original files, save keys, nickname, berries, friendship, XP, journal, scrapbook, and day/night behavior.

BACK UP FIRST
GitHub repository > Code > Download ZIP. Save as Totodile-v3.5.1-STABLE.zip.
Use the existing Export Save button to download a JSON backup of your pet progress, and keep it private.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload underwater-v36.js and underwater.png to the repository ROOT.
4. Replace sw.js with the included sw.js.
5. Edit index.html near the bottom. Keep the scripts in this order:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
   <script src="daynight-v32.js"></script>
   <script src="journal-v33.js"></script>
   <script src="scrapbook-v34.js"></script>
   <script src="adventures-v35.js"></script>
   <script src="layout-fix-v351.js"></script>
   <script src="underwater-v36.js"></script>
   Only ADD the last line if the first seven already exist.
6. Commit, wait for GitHub Pages to deploy, then reopen the site.
7. Keep all other files, including frames/, habitat.png, manifest.webmanifest.

FEATURES
- The habitat temporarily transforms into a new pixel-art underwater riverbed during adventures.
- Fishing: moving fish; tap a fish and Totodile swims to it and performs a chomp. Some fish dodge.
- Treasure: tap submerged rocks; Totodile swims to investigate, with two visits needed to uncover each discovery.
- Difficulty options: Normal (default, 45 seconds), Relaxed (70 seconds), Challenge (30 seconds).
- Earn collectibles in the existing Riverside Adventures inventory, plus journal entries and progression bonuses.
- Exit button restores the original riverside scene without losing progress.
- Existing save export/import buttons remain available in Games.

TEST
1. Games > Go Fishing. Underwater scene appears, fish swim, and Totodile swims to a tapped fish.
2. Confirm a chomp and bubbles, then complete a round to receive a collectible.
3. Try Treasure Hunt, investigate rocks twice, and collect a discovery.
4. Exit or finish a round and confirm the original habitat returns.
5. Confirm Riverside Clock remains below Friendship & Leveling in Habitat.
6. Reload and verify nickname, berries, XP, journal, notes and collected items remain saved.

TROUBLESHOOTING
If you still see the old game, wait for deployment and reopen the page, or use Ctrl+Shift+R on Windows. Do not clear website data.
To roll back, remove the underwater-v36.js script line and restore the v3.5.1 sw.js.

Visual in this file was generated with Microsoft Copilot.
JavaScript syntax and ZIP integrity were checked; full browser testing is still needed.
