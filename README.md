# Ñampulkafe

Kewün Newen III. Five oaths, each split in two across time; collect the halves, write them in the kimün chillka, read them back in the final battle.

Built on the Kuyfi Mapu engine (same tools, same art pipeline). Free, no ads, no purchases.

## Build

```
python3 build.py            # player build  -> www/index.html
python3 build.py --master   # master build  -> master/index.html (checkpoint menu)
```

New source files for this game: `src/namart.js` (Kallfütrewa sprites, from `tools/nam_dog.py`), `src/nampro.js` (prologue, hub, oath data, follower), `src/namrows.js` (map layouts, from `tools/nam_maps.py`), `src/namch1.js` (chapter 1), `src/nammaster.js` (checkpoints).

## State

- Built: prologue, the hub (Tripantu rüpü) with five rings, chapter 1 (Pire lof: village, cave with two floors, two minibosses, Ngoymatulfe, first oath half).
- Rings 2 to 5 show their year and say the chapter is not built.
- Mapudungun to check: `docs/review.md`.
- Save data is separate from Kuyfi and Kewün (`nampulkafe_v1`).
