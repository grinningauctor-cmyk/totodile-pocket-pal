TOTODILE POCKET PAL v3.4 - SNAPSHOTS & PERSONAL NOTES

This is an add-on to your working v3.3 Adventure Journal. It preserves the existing Pokédex, pet, friendship, XP, berries, day/night, and journal data.

BACKUP FIRST
GitHub repository > Code > Download ZIP. Save as Totodile-v3.3-STABLE.zip.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload scrapbook-v34.js to the repository ROOT, alongside journal-v33.js.
4. Replace the existing sw.js in the repository ROOT with the included sw.js.
5. Edit index.html (pencil icon). Near the bottom, keep the scripts in this order:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
   <script src="daynight-v32.js"></script>
   <script src="journal-v33.js"></script>
   <script src="scrapbook-v34.js"></script>
   (Only add the last line if the first four are already there.)
6. Commit the index.html change. Wait for GitHub Pages to deploy and reopen the site.
7. Keep all other files, including frames/, habitat.png and manifest.webmanifest.

FEATURES
- Two new sections inside the existing Journal tab: Snapshots and Notes.
- Collectible illustrated memory cards using existing pixel sprites for feeding, splashing, bedtime, tricks, victories, daily rewards, and baths.
- Up to one snapshot of each type per local day, keeping the latest 30.
- Personal notes (up to 1000 characters each), newest first, maximum 50 saved notes, with delete controls.
- Saves separately under localStorage key totodile-pocket-scrapbook-v34.
- Does not modify your v3.3 journal log or older save keys.

IMPORTANT
Snapshots are collectible illustrated cards, not literal screenshots of the habitat. They are based on journal entries, including recent v3.3 events still in the journal.
Your notes are stored only in this browser/device, not in your public GitHub repository.

TEST
1. Open Journal > Snapshots and Notes.
2. Feed or bathe Totodile, then check for a snapshot card.
3. Write a note, save it, reload, and confirm it remains.
4. Delete a test note and confirm it disappears.
5. Check Daily Log, Milestones, Achievements, XP, and day/night still work.

TROUBLESHOOTING
If you see the old version, wait for deployment and reopen the page. On Windows, use Ctrl+Shift+R. Do not clear website data.
To roll back, remove the scrapbook-v34.js script line and restore the stable sw.js if needed.

JavaScript syntax and ZIP integrity were checked, but browser interaction testing is still needed.
