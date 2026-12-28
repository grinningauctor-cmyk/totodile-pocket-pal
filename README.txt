Totodile Pocket Pal v4.22.2 - Ingredients Foundation

1. Export Complete Save and back up stable v4.22.1.
2. Replace index.html; add ingredients-v4222.js and the ingredient-sprites folder at repository root.
3. Keep all existing scripts and sprite folders. Commit, wait for GitHub Pages, hard refresh.

Adds collapsible Ingredients in Bag, after Berry Pouch. Read-only display for vegetables, grains, pantry, herbs, gathered items, and 10 seed packet types. Separate storage key totodile-pocket-ingredients-v4222; existing Berry Pouch remains unchanged. No harvesting, daily deliveries, gardening, cooking, or milling yet. Zero values are expected until future features supply items. Internal API RiversideIngredients supports future integrations; no timers. Flour placeholder artwork is temporary.

TEST: Bag Berry Pouch works; Ingredients expands; all categories show zero quantities; existing games and saves work; reload preserves progress; no broken artwork. Note: Complete Save exporter may need a later update to include this new storage key before quantities are earned.

Rollback: restore previous index.html and leave the new script/assets unused. Never clear browser storage.
