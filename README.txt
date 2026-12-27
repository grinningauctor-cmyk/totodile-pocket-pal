Totodile Pocket Pal v4.9.1 - Seasonal Decoration Movement Fix

1. Make a Complete Save backup first.
2. Replace ONLY seasonal-treasures-v49.js in your GitHub repository with the file in this ZIP.
3. In index.html change the existing script line to:
   <script src="seasonal-treasures-v49.js?v=491"></script>
4. Commit, wait for deployment, hard-refresh.

The fix raises the seasonal decorations above competing habitat overlays, improves pointer dragging, and adds a reliable Move button for each placed decoration. Select Move in the collapsible Seasonal Decorations section, then use arrow buttons to adjust position. It keeps the same saved state key and existing sprites, treasures and unlocks.

Test: Place an unlocked decoration; press Move and arrow buttons; try dragging it; reload and verify the position persists; check original Riverside Decorations still work.
