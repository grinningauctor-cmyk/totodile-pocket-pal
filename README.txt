Totodile Pocket Pal v4.4.2 - Collapsible Sections

1. Export your save and back up the working v4.4.1 GitHub repository. Do not clear site data.
2. Upload accordion-v442.js to the repository root.
3. In index.html, add this line AFTER layout-v441.js?v=441 and BEFORE </body>:
   <script src="accordion-v442.js?v=442"></script>
   Keep all other scripts in their current working order.
4. Commit, wait for GitHub Pages to deploy, then refresh.

The following seven sections become collapsible: Toy Playtime, Riverside Clock, Riverside Weather, Habitat Discoveries, Trick Training Grounds, Pokédex Research, Riverside Adventures. They start closed the first time; each remembers its own open/closed state. Riverside Decorations stays collapsible as in v4.4.1. Friendship & Leveling, Learned Tricks and the care meters stay visible.

The script wraps existing live controls without cloning or replacing them, preserving click handlers, rewards, timers and saved data. Section preferences use a new localStorage key totodile-pocket-panels-v442. No existing progress keys are modified.

Test each of seven menus, their buttons and games while expanded, state persistence after reload, the existing Decorations accordion, and normal pet features. Browser testing still required.
