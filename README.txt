Totodile Pocket Pal v4.17 - Consolidated Care & Play (test build)

IMPORTANT: Export a Complete Save and back up the working v4.16.1 repository before editing.

1. Upload interactive-care-v417.js and care-art folder to repository root.
2. In index.html REMOVE the two existing script tags for interactive-care-v416.js and play-bubble-fix-v4161.js.
3. Add one new script tag after habitat-only-v414.js and the wildlife art scripts, before </body>:
<script src="interactive-care-v417.js?v=4170"></script>
4. Keep toy-playtime-v44.js and all other scripts. Commit and hard-refresh.

This is a targeted Care & Play consolidation, not a complete repository refactor. It preserves existing reward handlers, uses placed ball/duck from the existing decoration storage and invokes the existing toy play buttons. No-toy Play uses cursor/touch chase without a bubble. Nap is untouched.

Test: Pet, Brush, Bathe, Play with placed ball, Play with placed duck, Play without toys, Cancel/no reward, Nap, other features and save.
If something fails, restore the two old script tags and remove the v417 tag; do not clear browser data.
Visual in this file was generated with Microsoft Copilot.
