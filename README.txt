TOTODILE POCKET PAL v3.5 - FISHING, TREASURE & SAVE BACKUPS

This is an add-on to your WORKING v3.4 game. Existing features and save keys remain intact.

BACKUP FIRST
GitHub repository > Code > Download ZIP. Save as Totodile-v3.4-STABLE.zip.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload adventures-v35.js to the repository ROOT, alongside scrapbook-v34.js.
4. Replace sw.js with the included sw.js.
5. Edit index.html near the bottom. Keep scripts in this order:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
   <script src="daynight-v32.js"></script>
   <script src="journal-v33.js"></script>
   <script src="scrapbook-v34.js"></script>
   <script src="adventures-v35.js"></script>
   Only ADD the last line if the others already exist.
6. Commit, wait for GitHub Pages to deploy, then reload the site.
7. Keep all other files, including frames/, habitat.png, manifest.webmanifest.

FEATURES
- Go Fishing: tap 3 moving fish markers in 18 seconds to catch a fish, with a chance of a sparkling fish.
- Treasure Hunt: find 3 markers in 18 seconds to collect a pebble, shell, or treasure chest.
- New collection counts saved in localStorage key totodile-pocket-adventures-v35.
- Completed adventures write entries to the existing journal and award a small XP/friendship bonus.
- Export Save: download a JSON backup containing your pet, progression, journal, notes, day/night, and adventure data.
- Import Save: select that JSON file and confirm before replacing local progress.

IMPORTANT
Your JSON backup includes personal journal notes. Store it privately, not in your public GitHub repository.
Import replaces local data, so export a fresh backup before testing an import.
This version reuses existing game artwork and does not change your original sprite files.

TEST
1. Complete Fishing and confirm a fish appears in the collection.
2. Complete Treasure Hunt and confirm an item appears.
3. Check that adventure entries appear in the Journal.
4. Export a save and verify a JSON file downloads.
5. Reload and confirm berries, nickname, XP, friendship, notes, and collected items remain.
6. Only after saving a backup, optionally test importing that same file.

TROUBLESHOOTING
If the old version appears, wait for deployment and reopen the page, or use Ctrl+Shift+R on Windows.
Do not clear website data, because it contains saved progress.
To roll back, remove the adventures-v35.js script line and restore the stable sw.js if needed.

JavaScript syntax and ZIP integrity were checked; full browser testing is still needed.
