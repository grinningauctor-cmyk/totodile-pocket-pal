Totodile Pocket Pal v4.5.1 - Favorite Weather

1. Export Save and download a GitHub repository backup first. Do not clear site data.
2. Replace BOTH pet-v3.js and weather-personality-v45.js in the repository root with these files.
3. In index.html, change the existing script lines (do not add duplicates) to:
   <script src="pet-v3.js?v=451"></script>
   <script src="weather-personality-v45.js?v=451"></script>
   Keep the same working script order.
4. Commit, wait for deployment and reload.

A random favorite weather (Sunshine, Rainstorm or Breezy) is assigned once and saved in totodile-pocket-weather-personality-v45. The favorite appears in the existing collapsible Weather Personality section. After a completed weather-play animation, favorite weather gives +8 happiness and -5 energy; other weather gives +3 happiness and -3 energy. The live pet state is updated inside pet-v3.js so the changes persist and the meters update correctly. Values stay between 0 and 100. Both manual and automatic weather play count. No XP or friendship rewards are added.

Test favorite display, favorite and nonfavorite stat changes, automatic reactions, reload persistence, weather controls, other care interactions and existing saves.
