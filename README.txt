Totodile Pocket Pal v3.8 - Trick Training Grounds

1. Back up your GitHub repository and Export Save in the game.
2. Upload training-v38.js to the repository root.
3. Edit index.html: directly AFTER the existing friendship-v31.js?v=370 script tag add:
   <script src="training-v38.js?v=380"></script>
   Keep the other script tags and their order unchanged.
4. Commit and wait for GitHub Pages to deploy, then reload.

The Pokédex now includes a Trick Training Grounds section below Learned Tricks.
Practice any unlocked trick. Each successful practice increments mastery, with an 8-second cooldown. Earn 1/2/3 stars at 3/8/15 practices. Water Show at 3 stars adds an enhanced droplet burst. Existing trick animations and daily XP/friendship rules are unchanged. Training uses a new localStorage key totodile-pocket-training-v38; all existing keys remain intact.

Test: training visible in Pokédex, locked tricks disabled, practice invokes trick animation, stars update, saved mastery survives reload, Water Show remains open-mouth and aligned.
