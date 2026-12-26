Totodile Pocket Pal v4.6 - Best Buddy Memories

1. Back up your working v4.5.1 GitHub repository and use Export Save. IMPORTANT: existing Export Save may not include new Best Buddy image data. Do not clear site data.
2. Upload best-buddy-v46.js to the repository root.
3. In index.html, add this line AFTER the existing weather-personality-v45.js?v=451 script line, as the LAST script before </body>:
   <script src="best-buddy-v46.js?v=460"></script>
   Preserve all earlier script tags in their working order.
4. Commit, wait for GitHub Pages deployment and refresh.

The Pokédex Learned Tricks section gets a Favorite Welcome-Home Trick selector listing only unlocked tricks. The Journal tab gets a collapsible Special Friendship Moments gallery. At 25/50/75/100 friendship, collectible keepsake illustrations are rendered using the current habitat.png and Totodile sprite. If you have already passed milestones, the corresponding cards are created at installation (not historical photographs). Each card stores a title, date and short story.

After reaching 100 friendship, occasional returns after 20+ minutes away may trigger a greeting using a visual version of the selected trick. Greetings do not consume daily trick XP or training mastery. They have a 6-hour cooldown and a chance of a surprise gift added to the existing Riverside Adventures Collection inventory. Separate Thinking of You memories may appear on later visits, with a 12-hour cooldown. No surprises are guaranteed on every return. The gallery stores at most 18 compressed keepsake illustrations in browser localStorage key totodile-pocket-best-buddy-v46.

Existing stats, XP, friendship, weather, decoration, journal and adventure keys remain unchanged except when a gift legitimately adds an item to the Collection. Images are illustrated keepsakes composed from game assets, not screenshots of actual past events. Some browser storage quotas may prevent saving many images; do not clear site data.

Test: favorite selector and persistence; Journal collapsible gallery; milestone cards; gifts after later eligible visits; saved images after reload; existing Collection, tricks and other game systems. Long cooldown surprises need real elapsed time to test. Browser testing is still required.
