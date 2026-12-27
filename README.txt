Totodile Pocket Pal v4.9 - Seasonal Treasures & Decorations

1. First download a v4.7 Complete Save and back up the working v4.8 repository.
2. Upload seasonal-treasures-v49.js to your GitHub repository root.
3. Upload the seasonal-decor folder with all eight PNG sprites.
4. Add after seasons-v48.js?v=480, before </body>:
   <script src="seasonal-treasures-v49.js?v=490"></script>
5. Commit, wait for GitHub Pages deployment, then hard refresh.

Two new collapsible Habitat sections: Seasonal Treasures & Collections, and Seasonal Decorations.
Search for seasonal treasure every 15 seconds. The current season comes from v4.8's calendar/manual override. Each season has two treasures. Collect two copies of a treasure to unlock the matching decoration. Then Place, Put away, drag, or select and use arrow controls to reposition it. You may keep decorations placed even after changing season.

The eight seasonal items and decoration sprites are separate from the existing Riverside Adventures inventory and v4.1 Decorations, so neither existing collection is modified. All new data is stored under totodile-pocket-seasonal-v49 and included automatically in the v4.7 Complete Save. No changes to XP, friendship, weather or favorite weather.

Tests: both menus collapse; switch seasons and find matching treasures; unlock; place/drag/put away; reload and check saved data; verify original decorations, weather and other features. Browser testing required.

Visual in this file was generated with Microsoft Copilot.
