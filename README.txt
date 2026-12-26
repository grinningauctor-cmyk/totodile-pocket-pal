Totodile Pocket Pal v4.3 - Interactive Bedtime

1. Back up your working GitHub repository and Export Save before installing. Do not clear browser site data.
2. Upload bedtime-v43.js to the repository root.
3. In index.html, add this line AFTER habitat-interactions-v42.js?v=420, as the last script before </body>:
   <script src="bedtime-v43.js?v=430"></script>
   Keep the other scripts in their current working order.
4. Commit, wait for GitHub Pages deployment, then reload the game.

Press Tuck In at night (or Take a Nap in daytime). Totodile visually walks to a placed Cozy Nest, curls up, sleeps with floating Zs, wakes, stretches, and returns to normal wandering. If no Cozy Nest is placed, he naps in place. The existing v3.2 bedtime counter, energy effects and daily routines are not changed. A separate counter of watched cozy rests uses localStorage key totodile-pocket-bedtime-v43.

This is a visual animation using the existing sprite and a temporary overlay. It doesn't alter the underlying movement controller. During the short animation, avoid starting a minigame or triggering another trick. No new sprite images are required.

Test: nest placed, Tuck In, walking/curling/sleeping/waking, existing bedtime count and energy, no-nest fallback, and saved progress after reload. Full browser test still required.
