Riverside v4.22.13.11 - Legacy art replacement pilot

Replace index.html and pet-v3.js in repository root. KEEP existing walk-sprites, personality-sprites, sleep-sprites, action-sprites, and all other game files. No new sprite folder is required.

All nine original main-pet mode groups (idle, blink, run, dance, click, yawn, jump, water_gun, sleep) now render approved Totodile artwork instead of frames/<mode>/*.png. Walking and personality actions remain unchanged. Note: blink uses a curious glance rather than a true eyelid animation; water_gun uses a yell pose rather than a custom spray sprite; yawn uses waking poses. Those need dedicated future artwork. Run uses the approved right-facing walking poses at a faster cadence, not a new running animation.

The underwater adventure module underwater-v36.js independently references old frames/walk and frames/water_gun for its swimmer; this ZIP deliberately does not modify that separate game. Preserve underwater game logic until its dedicated swimming/chomping art review.

Export Complete Save and back up v4.22.13.10. Commit the two replacement files and hard-refresh. Test all eight walking directions, care reactions, dance, sleep, jump, pond, feeding, games, stats and reload. This ZIP is syntax and integrity checked but not browser-tested.
