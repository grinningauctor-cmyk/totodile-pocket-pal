Totodile Pocket Pal v4.21.4 - Weather & Seasons targeted cleanup

Back up v4.21.3 and export Complete Save. Replace only weather-personality-v45.js and seasons-v48.js in your GitHub repository. Change their existing index.html script URL query parameters to ?v=4214, preserving order. Commit, wait for Pages deployment, hard refresh. Do not clear browser data.

Changes: only update weather personality labels and seasonal description when their text changes. Keep original timers, animation effects, favorite weather, storage keys, weather engine, layout observer, seasonal treasures and interactions unchanged.

Test weather modes Auto/Sun/Rain/Breeze, favorite weather and reaction counts, automatic reactions, four seasonal overrides and scenery, particles, seasonal notes, underwater visibility, saved progress and reload, Complete Save.

Rollback: restore these two JS files and script URLs from v4.21.3.
