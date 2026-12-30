Riverside v4.22.13.9 Action Visuals

Replace index.html and pet-v3.js, upload action-sprites folder intact. KEEP walk-sprites, personality-sprites, sleep-sprites, all other files.

Butterfly chase uses approved 0/16/8/0px jump with 260/280/240/700ms timing. Occasional Scratch/stumble actions appear as idle variations. All five approved Scratch directions included; climb poses included without forced vertical travel (requires future environment-specific integration). Action clips can be invoked with document.dispatchEvent(new CustomEvent("totodile:action",{detail:{name:"climb"}})) from a future hotspot. Existing saves and game logic preserved.

Test walk, butterfly jump height, Nap/wake, Play cheer, other games, feeding, stats, reload. Roll back backed-up v4.22.13.8 scripts if needed.
