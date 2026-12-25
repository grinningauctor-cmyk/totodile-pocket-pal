TOTODILE POCKET PAL v3.3 - ADVENTURE JOURNAL

This is an additive update to your WORKING v3.2 GitHub Pages game.
It does not replace pet-v3.js, friendship-v31.js, daynight-v32.js, your sprites or the habitat.

BACK UP FIRST
On GitHub, open your repository, click Code > Download ZIP, and save it as Totodile-v3.2-STABLE.zip.

INSTALL
1. Extract this ZIP on Windows.
2. Open https://github.com/grinningauctor-cmyk/totodile-pocket-pal
3. Upload journal-v33.js to the repository ROOT, alongside index.html, pet-v3.js, friendship-v31.js, and daynight-v32.js.
4. Replace the existing sw.js in the repository ROOT with the included sw.js.
5. Edit index.html (pencil icon). Near the bottom, find:
   <script src="pet-v3.js"></script>
   <script src="friendship-v31.js"></script>
   <script src="daynight-v32.js"></script>
6. Directly AFTER those lines, add:
   <script src="journal-v33.js"></script>
7. Commit the index.html change. Wait for GitHub Pages to deploy, then reload the site.
8. Keep all existing frames/, habitat.png, manifest.webmanifest and other files unchanged.

WHAT'S NEW
- Fifth Pokédex tab: Journal.
- Daily Log: time-stamped events for care, feeding, tricks, minigame victories, and bedtime.
- Milestones: first day together, current level and friendship, tricks unlocked, bedtime count.
- Achievements: First Splash, Berry Lover, Best Buddies, Trick Master, Night Owl, Butterfly Hunter.
- Journal stores up to 100 recent entries in its own localStorage key totodile-pocket-journal-v33.
- Your original pet save, XP/friendship, and day/night save keys are unchanged.

IMPORTANT
The journal begins recording NEW events after v3.3 is installed. It cannot reconstruct every historical action from older versions.
Existing level, friendship, bedtime count, and original start date are shown where available.
Achievement counts for feeding, splashes and minigame wins begin at installation; friendship/level/bedtime achievements can use existing values.

TEST
1. Open Journal, view Daily Log, Milestones, and Achievements.
2. Pet and feed Totodile, then check new Daily Log entries.
3. Win a butterfly minigame and check the log and achievement progress.
4. Reload and verify journal entries, berries, nickname, XP and friendship are still present.
5. Confirm the day/night clock and Tuck In still work.

TROUBLESHOOTING
If you see the old version, wait for deployment and reopen the site, or use Ctrl+Shift+R on Windows.
Do not clear website data, as it contains saved progress.
To roll back, remove the journal-v33.js script line from index.html and restore your stable sw.js if needed.

JavaScript syntax and ZIP structure were checked; full iPhone browser behavior has not yet been tested.
