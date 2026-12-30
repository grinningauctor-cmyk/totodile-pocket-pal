Riverside v4.22.13.10 - Stage 5 polish pilot

Replace only index.html and pet-v3.js in the repository root. Keep existing walk-sprites, personality-sprites, sleep-sprites, action-sprites and all other game files.

Changes: Stable direction for each walk (prevents sprite heading flips as Totodile nears a destination); stop drift when starting a personality/action clip; preload approved walking and action images to reduce first-play flicker. No sprite pixels, timing, game rewards, storage keys, or other scripts changed.

Back up current v4.22.13.9 and Complete Save. Commit, wait for GitHub Pages, hard refresh Ctrl+Shift+R. Test walking all 8 directions, jump/landing, Scratch, sleep/wake, play, berry feeding, saved stats, reload, and other minigames. Browser verification is not included.
