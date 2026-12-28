Totodile Pocket Pal v4.17.1 - Consolidated Care & Play, Rubber Duck Fix

1. Export a Complete Save and back up the working repository.
2. Extract ZIP. Replace interactive-care-v417.js in the repository root. The care-art folder is unchanged and included for completeness.
3. In index.html, REPLACE the existing v4.17 line with:
<script src="interactive-care-v417.js?v=4171"></script>
4. Do not add another script. Keep toy-playtime-v44.js. Commit and hard-refresh.

The Play handler now checks actual placed decoration sprites and alternates beach ball / rubber duck when both are placed. No new patch file is loaded. Pet, Brush, Bathe, Nap, original care rewards and saved data are unchanged.

Test with duck only, ball only, both toys (play twice), no toy, and remaining Care & Play. Roll back to the previous v4.17 JS if needed.
Visual in this file was generated with Microsoft Copilot.
