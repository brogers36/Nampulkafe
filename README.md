# Ñampulkafe

Kewün Newen III. Five oaths, each split in two across time; collect the halves, write them in the kimün chillka, read them back in the final battle.

Built on the Kuyfi Mapu engine (same tools, same art pipeline). Free, no ads, no purchases.

## Build

```
python3 build.py            # player build  -> www/index.html
python3 build.py --master   # master build  -> master/index.html (checkpoint menu)
```

New source files for this game: `src/namart.js` (Kallfütrewa sprites, from `tools/nam_dog.py`), `src/nampro.js` (prologue, hub, oath data, follower), `src/namrows.js` (map layouts, from `tools/nam_maps.py`), `src/namch1.js` (chapter 1), `src/namfoe.js` (enemy art, from `tools/nam_foes.py` + `tools/namfoes/foes.c`), `src/nammusic.js` (the ten songs and the cold tint), `src/namjump.js` (Kallfütrewa in the time travel), `src/nammaster.js` (checkpoints).

## State

- Built: prologue, the hub (Tripantu rüpü) with five rings, chapter 1 (Pire lof: village, cave with two floors, four new enemies, two minibosses, the boss Ülkantulayay, first oath half).
- Rings 2 to 5 show their year and say the chapter is not built.
- Mapudungun to check: `docs/review.md`.
- Save data is separate from Kuyfi and Kewün (`nampulkafe_v1`).

## Artifacts (private, claude.ai)

Same two links every time; republish to them with `python3 tools/artifact.py <build> <out folder>` and `publish_files`.

- Player: https://claude.ai/artifact/EsgQWWtZae3rydAkDCc7iu (slug 705a4685-80c3-4ca5-bdb6-c2d47788623e)
- Master: https://claude.ai/artifact/Ub3anBaxMfE8KheCJDb16V (slug df679f9a-f528-4139-afdd-52098eaf902e)
