Totodile Pocket Pal v4.4.1 - Habitat Layout & Collapsible Decorations

1. Export Save and back up the working v4.4 GitHub repository. Do not clear site data.
2. Upload layout-v441.js to the repository root.
3. In index.html, add this line directly AFTER toy-playtime-v44.js?v=440, before </body>:
   <script src="layout-v441.js?v=441"></script>
   Keep all other scripts in their current working order.
4. Commit, wait for GitHub Pages deployment and refresh.

The Habitat tab now orders Care & Play and needs meters, Toy Playtime, Friendship & Leveling, Riverside Clock, Riverside Weather, Riverside Decorations, and Habitat Discoveries. Riverside Decorations becomes a collapsed-by-default expandable collection, and remembers whether you left it open. Existing decoration buttons and event handlers are moved intact, not recreated. No changes to pet, inventory, XP, friendship, weather, bedtime, or toys.

Test: Toy Playtime immediately below meters and above Friendship; decorations expand/collapse; unlock/place/put away/drag still work; menu preference survives reload; other features remain working.
