Totodile Pocket Pal v3.1 - Friendship and Leveling Add-on

This update is additive. It does not replace the working v3 game or its save data.

1. Back up your working GitHub repository first (Code > Download ZIP).
2. Extract this ZIP on Windows.
3. Upload friendship-v31.js to the ROOT of your existing GitHub repository, next to index.html and pet-v3.js.
4. On GitHub, open index.html and click Edit (pencil icon).
5. Find this existing line near the very bottom:
   <script src="pet-v3.js"></script>
6. Directly AFTER it, add:
   <script src="friendship-v31.js"></script>
7. Commit the index.html change. Wait for GitHub Pages to deploy and refresh the site.
8. Keep frames/, habitat.png, sw.js and manifest.webmanifest unchanged.

NEW FEATURES
- XP from care actions, berry feeding, and winning minigames.
- Friendship meter from 0 to 100, with friendship ranks.
- Level bar, levels 1 to 99, increasing XP requirements.
- Unlock Happy Hop at level 2, Spin at level 4, Water Show at level 6.
- Tricks can be performed any time after unlocking; XP and friendship bonuses are once per day per trick.
- New progress is stored in a separate localStorage key, totodile-pocket-progression-v31.
- Existing nickname, berries, rewards, and pet stats remain under totodile-pocket-v1.

TEST
Pet Totodile, check the XP bar, reload, and confirm the level and friendship are preserved.
Play a minigame and win, then confirm the XP bonus. Reach level 2 to unlock Happy Hop.

If the add-on causes a problem, remove the added script line from index.html; your existing v3 game will remain intact.
