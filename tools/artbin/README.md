# The art bin (docs/arte/Kuyfi_Mapu_arte.docx)

Every picture in Kuyfi Mapu, on contact sheets, in the format of Kewün Newen's art compendium. To rebuild it after new art lands, run from an empty working folder:

1. `python3 ext.py`: pulls every image stored in `src/*.js`, keeps those not byte-identical to Kewün Newen's (needs the Kewün repo at `/home/claude/kewun-ni-newen`), writes `img/` and `meta.json`.
2. `NODE_PATH=... node maps.js`: builds nothing; loads `master/index.html` in headless Chrome and screenshots the centre of every Kuyfi map into `maps/` (needs both master builds).
3. `python3 sheets.py`: draws the contact sheets into `sheets/` and writes `groups.json`.
4. `NODE_PATH=... node build.js`: writes `Kuyfi_Mapu_arte.docx` (green Arial).

Paths to the two repos are set at the top of `ext.py`, `maps.js` and `sheets.py`.

## The art bin page (claude.ai artifact "Kuyfi Mapu art bin", slug b9bccdf7-9a2e-4d4a-8983-56dd4971d25a)

After steps 1 and 2 above, `python3 site.py` writes `site/` (`items.json`, `hero.webp`, `i/*.png|webp`); copy `site_index.html` to `site/index.html` and republish the folder to the same artifact (publish_files, mode patch, at most 256 files per call).


## Republishing (Dec 12)
After site.py, run `python3 stable.py PREV_items.json PREV_files.json` with the published items.json (read_file) and the list_files output. It keeps each unchanged image's old file name, so the republish sends only new or changed files (listed in /tmp/artbin_send.json) and removes only the ones no longer used (/tmp/artbin_remove.json). An artifact version holds at most 512 files.
