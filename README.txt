Totodile Pocket Pal v4.21.5 - Main Pet UI Optimization

1. Export Complete Save and back up v4.21.4.
2. Replace pet-v3.js in GitHub with the supplied file.
3. Change only its existing index.html script URL to pet-v3.js?v=4215; keep loading order.
4. Commit, wait for GitHub Pages, hard-refresh. Never clear browser storage.

This update skips unchanged text, disabled flags and stat input values. The 110ms animation loop, movement, butterfly, rewards, event listeners and saved keys are unchanged.

Test: idle/walk/turn/jump/dance/sleep; drag and wave; berry feeding and daily reward; pet/brush/bath/play; both minigames and countdown; stat changes and mood; weather rewards; tabs and nickname; reload and Complete Save.

Rollback: restore previous pet-v3.js and script query from v4.21.4.
