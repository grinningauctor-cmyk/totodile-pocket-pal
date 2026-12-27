Totodile Pocket Pal v4.7 - Complete Save & Restore

1. Back up your GitHub repository and export your existing save first.
2. Upload complete-save-v47.js to the repository root.
3. Add this AFTER friendship-art-v461.js?v=461 and BEFORE </body> in index.html:
   <script src="complete-save-v47.js?v=470"></script>
4. Commit and wait for GitHub Pages to deploy; hard-refresh.
5. Open Journal > Complete Save & Restore.
6. Download complete backup; keep the .json file somewhere safe, e.g. another device/cloud storage.
7. To restore on another browser/device, open the same app there, choose the .json, review its date, check the replacement confirmation, and press Restore. The app reloads.

This exports every localStorage entry beginning 'totodile-pocket-', including v4.6 friendship images and preferences. It does not include image files in the GitHub repository (they remain on your hosted site), nor browser data outside this prefix. Restore replaces all matching Totodile entries in the destination browser. Keep backups private and do not import JSON from strangers. Does not sync automatically.

TEST: Download backup, inspect file exists and has entries, then (preferably in a separate browser profile) import and verify friendship, images, inventory, decorations and settings. Do not test destructive restore on your only copy of progress.
