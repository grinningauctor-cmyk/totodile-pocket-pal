Totodile Pocket Pal v4.8 - Seasons of the Riverside

1. Export a complete save with v4.7 and back up the working repository.
2. Upload seasons-v48.js to the repository root.
3. Upload the entire seasons folder containing spring.png, summer.png, autumn.png, winter.png.
4. In index.html, add this after complete-save-v47.js?v=470 and before </body>:
   <script src="seasons-v48.js?v=480"></script>
5. Commit, wait for GitHub Pages to deploy, hard-refresh.

The new collapsible Riverside Seasons section appears in Habitat. Auto follows northern hemisphere meteorological seasons from the device's local calendar: Mar-May spring, Jun-Aug summer, Sep-Nov autumn, Dec-Feb winter. Manual overrides allow all four. Each season has pixel-art scenery; Spring/Autumn/Winter have drifting effects. Press Explore this season for a playful Totodile reaction and to unlock its Seasonal Field Note in Journal.

The script does not change weather, friendship, XP, favorite weather, existing decorations, or other saved data. Seasonal preferences and observations are saved under totodile-pocket-seasons-v48 and included by v4.7 Complete Save.

TEST: select all four seasons; verify backgrounds, particles and Totodile; check Journal field notes; select Auto; reload and check saved setting; verify weather and existing features. Browser integration still requires testing.

Visual in this file was generated with Microsoft Copilot.
