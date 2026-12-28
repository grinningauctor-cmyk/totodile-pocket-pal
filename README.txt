Totodile Pocket Pal v4.19 - Wildlife & Friendship Memories Cleanup (test build)

1. Export a fresh Complete Save and back up the working v4.18 GitHub repository.
2. Replace wildlife-v413.js, wildlife-friendships-v415.js and best-buddy-v46.js with the ZIP versions.
3. Update their EXISTING script lines, preserving their original positions:
<script src="wildlife-v413.js?v=4190"></script>
<script src="wildlife-friendships-v415.js?v=4190"></script>
<script src="best-buddy-v46.js?v=4190"></script>
4. REMOVE script lines for wildlife-art-v4151.js and friendship-art-v461.js. Do not delete their original files yet.
5. KEEP the existing wildlife-friendship-art and friendship-art folders. They are required and are not included here.
6. Commit and hard-refresh.

The replacement integrates existing illustrated artwork mapping, corrects fish spelling, removes two MutationObservers, keeps old saved snapshots intact, and cancels obsolete wildlife visitor expiry timers. No storage keys change.

Test: wildlife observations and befriending, return visits and gifts, old/new wildlife artwork, Best Buddy milestone/surprise illustrations, favorite greeting, save/reload, and all other features.
Rollback: restore the three previous scripts and both removed art script lines. Never clear browser data.
