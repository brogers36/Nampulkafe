# Ñampulkafe

Kewün Newen III. Five oaths, each split in two across time; collect the halves, write them in the kimün chillka, read them back in the final battle.

Built on the Kuyfi Mapu engine (same tools, same art pipeline). Free, no ads, no purchases.

## Build

```
python3 build.py            # player build  -> www/ (index.html + g/), whole page in build/player.html
python3 build.py --master   # master build  -> master/index.html (checkpoint menu)
```

New source files for this game: `src/namart.js` (Kallfütrewa sprites, from `tools/nam_dog.py`), `src/nampro.js` (prologue, hub, oath data, follower), `src/namrows.js` (map layouts, from `tools/nam_maps.py`), `src/namch1.js` (chapter 1), `src/namfoe.js` (enemy art, from `tools/nam_foes.py` + `tools/namfoes/foes.c`), `src/nammusic.js` (the ten songs and the cold tint), `src/namjump.js` (Kallfütrewa in the time travel), `src/nammaster.js` (checkpoints).

## State

- Built: prologue, the hub (Tripantu rüpü) with five rings, chapter 1 (Pire lof: village, cave with two floors, four new enemies, two minibosses, the boss Ülkantulayay, first oath half).
- Rings 2 to 5 show their year and say the chapter is not built.
- Mapudungun to check: `docs/review.md`.
- Save data is separate from Kuyfi and Kewün (`nampulkafe_v1`).

## Kimlayay, second half: the school of the machines (Dec 23)

- `src/namfu.js`: the school very far ahead (region `nm8`, flags and maps `fu_`): the yard, the classroom, the machine's room, two floors of the archive and the fight. `FUR` is the machine's record; `fuV0` to `fuV3` are the four proofs, `fuKids` the fifth, `fuEnd` the ending.
- `tools/nam_fu.py`: skins, things, walking frames, the old machine and Millantu -> `src/namfudata.js`. Battle art: `python3 tools/nam_foes.py n9`, and then `tools/nam_tem_sheets.py` again. Models 178, 180 to 206 of `tools/namfoes/foes.c`.

## GitHub

https://github.com/brogers36/Nampulkafe (public). The trilogy bible (story and ending) is kept out of it: `.gitignore`.

## Artifacts (private, claude.ai)

Same two links every time; republish to them with `python3 tools/artifact.py <build> <out folder>` and `publish_files`.

- Player: https://claude.ai/artifact/EsgQWWtZae3rydAkDCc7iu (slug 705a4685-80c3-4ca5-bdb6-c2d47788623e)
- Master: https://claude.ai/artifact/Ub3anBaxMfE8KheCJDb16V (slug df679f9a-f528-4139-afdd-52098eaf902e)

## The open world (Dec 22)

One Wallmapu (100 x 92 tiles) walked in three times: `nw_k` (kuyfi), `nw_f` (fantepu), `nw_z` (küpakalechi antü).
- `tools/nam_world.py` makes the three maps (`src/namworldrows.js`) and checks that every place, crack and hidden chest can be reached. Rerun it after moving anything.
- `src/namworld.js`: maps, ground painted in 8 x 8 squares as you come near, cracks in time, rings as fast travel, the map screen (V or the Mapu button), the dog's arrow, eight places hidden in time.
- `src/namkach.js`: the wheat field (first half of Nütramkalayay), the four world wekufü (`n2esp n2nie n2tim n2pan`) and the three world songs.
- `NW_HALF` lists the ten halves of the oaths with place and time. `built:1` marks the ones with a story: Pire lof and the wheat field.

## Painted art of chapter 1 (Dec 22)

`art/nam/sheets/*.png` are Brandon's Gemini sheets; `python3 tools/nam_sheets.py` cuts them into `src/namfoe.js` (idle and attack) and `src/namdef.js` (defeats, Kallfütrewa in the tunnel).

## Concepción, the dog, the dungeons (Dec 22)

- `src/namconce.js`: the city, its people, the terminal, the first half of Wiñolayay. `src/namdog.js`: Kallfütrewa's battle turn.
- `tools/nam_floors.py`: the floors of the dungeons (checked by playing them) -> `src/namcavedata.js`, built by Kuyfi's cave engine.
- `tools/nam_dgart.py`: dungeon stone and objects, the painted town, walking frames -> `src/namdgart.js`; `src/nammove.js` uses them.
- `docs/Nampulkafe_personajes_Gemini.docx`: 34 prompts for the character art still missing.

- `src/namka.js` (Ka ke kewün): seven optional visits to other peoples. Sources of every word: `docs/otras_lenguas.md`. Art: `tools/nam_ka.py`.

- `src/namsp.js`: San Pedro de la Paz, four maps by sector, the signs (-we), Rüngalfe. `tools/nam_people.py`: Brandon's walking sheets and people -> `src/nampeople.js`.
- `docs/Nampulkafe_pueblos_SanPedro_Gemini.docx`: 28 prompts, the seven peoples and San Pedro.

## Kimlayay, first half (Dec 22)

- `src/namkim.js`: the school in the past: yard, classroom, kitchen, the corridor at night (stealth: `lam:1` people carry light, `kiLit()` works out the lit tiles), the attic, two cellars and the fight.
- `tools/nam_kim.py`: rooms, cellars, things and walking frames -> `src/namkimdata.js`. Battle art: `python3 tools/nam_foes.py n5`. Models 19 to 24 and 101 to 110 of `tools/namfoes/foes.c`.

## Candelaria (Dec 22)

- `src/namcand.js`: the area, Carmen Lienkura's house, her last quest, the scene, the translation read to any machi or lonko (`clAsk` wraps every NPC whose look starts with lonko or machi), the silver star. `tools/nam_cand.py` cuts Brandon's two pictures (`art/nam/cand/`) into `src/namcanddata.js`.

## Tukulpalayay, first half (Dec 23)

- `src/namtuk.js`: the quiet house (region `nm5`): the yard, the room, `tk_mem` (the same room as it was; `S.flags.tk_mi` says whose memory), the six chairs (`TKP[i].c` is each person's chair, `tkSolved`), two floors inside the wardrobe and the fight. `TKSUB` / `TKTINT` name the painted people who stand in until their sheets arrive.
- `tools/nam_tuk.py`: rooms, things and walking frames -> `src/namtukdata.js`. Battle art: `python3 tools/nam_foes.py n6`. Models 25 to 29 and 111 to 124 of `tools/namfoes/foes.c`.
- `docs/Nampulkafe_casa_callada_Gemini.docx`: 29 prompts for the quiet house, with its reference pictures in the zip.

## The neighbours (Dec 23)

- `src/namvec.js`: nineteen painted people of Concepción and San Pedro (`VEC`: map, place, line, gift). Sheets `art/nam/sheets/p_v_*.png`, cut by `tools/nam_people.py`.

## Ülkantulayay, second half: Puel mapu (Dec 23)

- `src/nampue.js`: the house across the mountains (region `nm6`): the yard with its six tasks (`PUT`, `puDone`, `puEx`), cows you push (`puCow`), the house, two floors of the wind cave and the fight. The music `nmPue0` to `nmPue6` gains one voice per task (`puSong`).
- `tools/nam_pue.py`: cave, things, walking frames -> `src/nampuedata.js`. Battle art: `python3 tools/nam_foes.py n7`. Models 130 to 134 and 140 to 153 of `tools/namfoes/foes.c`.

## Nütramkalayay, second half: Temuko (Dec 23)

- `src/namtem.js`: the tower in the near future (region `nm7`, flags and maps `tm_`): the square, the lobby, four flats, two floors of the shaft and the fight. `TMG` holds the four messages and what the machine does to each; `tmFix` is the puzzle (find the change, put the original back), `TMH` the panel in the air; `tmAsk` the reporting (`pienew`, `pieymew`, `pifiñ`, `pieyu`). `S.flags.tm_st` is how far the messages have got (0 to 5).
- `tools/nam_tem.py`: skins, things, walking frames and the residents -> `src/namtemdata.js`. The residents are painted neighbours of San Pedro and Candelaria recoloured, with the device at the ear (`tm_abu`) and without it (`tm_abu0`), until their own sheets are painted. Battle art: `python3 tools/nam_foes.py n8`. Models 135 to 139 and 154 to 176 of `tools/namfoes/foes.c`.
- `tools/nam_tem_sheets.py`: Brandon's 25 painted sheets (Gemini, Dec 23, `art/nam/sheets/tem/`) take the place of all of that. Run it after `nam_tem.py`, and again after `nam_foes.py n8`. Only Rayenka and Doña Wangülen are still recoloured neighbours. `NMTEMB` holds the two battle places and the dinner (`TMDIN`).
- `docs/Nampulkafe_Puel_mapu_Gemini.docx`: 22 prompts for this chapter, reference pictures in the zip.
- Seven walking sheets without faces (`H3` in `tools/nam_people.py`, `p_h_*.png`): Manke, Aukan, Ailén, a student, two neighbours, the Biotrén driver. Portraits for everyone with a sheet: end of `src/namvec.js`.

The school's painted sheets (21 of 24, Dec 23) are in `art/nam/sheets/fut/`: `python3 tools/nam_fu.py && python3 tools/nam_fu_sheets.py`. Run the second script again after `tools/nam_foes.py n9`. Still missing: `fu_things1`, `fu_things2`, `fu_things3` (the furniture is rendered until then).

## Tukulpalayay, second half: Viña over the water (Dec 23)

- `src/namvi.js`: Viña del Mar very far ahead (region `nm9`, flags and maps `vi_`): the boardwalk, Lafkenray's tram, two floors under the sea and the fight. `VIP` is whose habit each one was (the order of the chairs), `viT0` to `viT5` the six conversations, `viWho` the question the player answers from memory. The boardwalk paints its own ground (`ground(k)`: the evening, the tide out, the end). `VIES` holds the screen for the ending picture, once it is painted.
- `tools/nam_vi.py`: skins, things, walking frames and the people (painted neighbours in other clothes) -> `src/namvidata.js`. Battle art: `python3 tools/nam_foes.py nv`, then `nam_tem_sheets.py` and `nam_fu_sheets.py` again. Models 177, 179 and 207 to 238 of `tools/namfoes/foes.c`.
- `docs/Nampulkafe_Vina_Gemini.docx`: 30 prompts, reference pictures in the zip.

## Wiñolayay, second half: Concepción in the air (Dec 23)

- `src/namco.js`: the centre of Concepción, very far ahead, going round above the forest (region `nm10`, flags and maps `co_`): the deck, the wheelhouse, two floors of engines, the fight and the clearing. `COP` is the chart (who knows which stretch), `coT0` to `coT4` the five conversations, `coHelm` the steering, `coEnd` the ending. The forest below the deck is drawn by the block after "the deck and what goes by below": it scrolls while the city flies and stops once it lands.
- `tools/nam_co.py`: skins `cub`, `maq`, `tim`, things, walking frames and the people (painted neighbours in other clothes) -> `src/namcodata.js`. Battle art: `python3 tools/nam_foes.py nx`, then `nam_tem_sheets.py` and `nam_fu_sheets.py` again. Models 239 to 262 of `tools/namfoes/foes.c`.
- With this, all ten halves of the oaths can be found. Next: the kimün chillka, the last battle and the ending.

## The artifacts

`python3 tools/artifact.py build/player.html out/player` splits a build into many small files, at most 190 pictures each, named after their contents: claude.ai cannot review a file with several hundred, and then nobody outside the organization can open the page. When updating, send `index.html` and only the `a-*.js` files that are new, and remove the ones that are gone. Do not go back to a few big files.

## The painted things (Dec 23)

- `art/nam/sheets/cosas/`: Brandon's two sheets, 60 things. `python3 tools/nam_cosas.py` -> `src/namcosasdata.js`. `src/namcosas.js` places them (`cz(map, thing, x, y, es, en)`) and holds the errand of the cook in Pire lof.
- Kept for the kimün chillka and the ending: `atril`, `libro`, `tintero`, `papeles`, `rollo`.
- `art/nam/sheets/cosas/kutama.png`: Brandon's 25 keepsakes. `python3 tools/nam_kutama.py` -> `src/namkutdata.js`; `src/namkutama.js` is the bag (menu, Kutama): the table `KUT` ties each thing to a flag, a place and a sentence.

## The end (Dec 23)

- `src/namfin.js`: the pewen of the three times, the road of the years with its ten people (`fn_rupu`, `fn_rupu2`), the writing on the book (`fnWrite`), the final battle in five forms (`nz0`-`nz4`, in the order the player wrote the oaths: `S.fnO`), the reading (`fnRead`), the last page (`S.fnOwn`), the way home, the credits (`FNCR`), and life after the end (`fn_lof`).
- `tools/nam_fin_sheets.py` -> `src/namfindata.js` (the book, the fog, Ayün, the kuku, the pewen, the places). Battle art: `python3 tools/nam_ngoy.py`, from his own painted figure (`art/nam/sheets/ngoy/base.png`), after any run of `nam_foes.py`; his painted sheets will come on green, not magenta. Models 268 to 270 of `tools/namfoes/foes.c`.
- Prompts: `docs/Nampulkafe_final_Gemini.docx`.

## The last battle, through time (Dec 23, later)

- `src/namepic.js`: the falls through the years before each page (`fzFall`: five storms, the pieces of the word, Kallfütrewa's bark, old wekufü crossing, a friend's hand), who comes when called (`FZG`, `FZA`, `fzCast`) and the scene of an arrival (`fzSplash`).
- `src/namepicb.js`: the summons and the calls in battle (`fzSummon`, `fzAsk`), the last form `nz5` (`fzKom`, `fzRally`), `fzShout`, the painted places, and the three pictures (`fzPic`).
- `src/namepmus.js`: strings, choir, piano and great drum for the synth; `nmEpS0`-`4` (falls), `nmEpB0`-`4` (pages, one more voice in each), `nmEpF` (the last form: it quotes `ngoyFinal` of game 1 and `kyBoss` of game 2, and ends in the kuku's tune in the major), `nmEpD`.
- `tools/nam_fin_sheets.py`: Brandon's 18 painted sheets (`art/nam/sheets/fin/`). `tools/nam_ngoy.py` now only makes `nz5`.
- Flags: `fn_fell` (falls done), `fz_k` (1 he has put on everything, 2 the last fall is over, 3 won). The place is kept after every fall and every page.
- Master copy: checkpoints "La batalla · página 2" to "5", "Kom" and "la última forma".

## The chase (Dec 23, night)

- `src/namchase.js`: the final area, six places (`ch_ulk`, `ch_nut`, `ch_kim`, `ch_win`, `ch_tuk`, `ch_kom`), the three flights in each, what he throws on the map, the five new enemies, the moving backdrops (the last battle of Kuyfi behind page 4, the dream behind page 5), and the silence of the victory fanfare.
- Art: Brandon's 44 painted sheets (`art/nam/sheets/chase/`), cut by `tools/nam_chase_sheets.py` into `src/namfoe.js` (his six forms), `src/namchdata.js` (six defeats, five creatures) and `src/namchart.js` (projectiles, impacts, things, grounds, abysses, backdrops). `tools/nam_ngoy.py` and `tools/nam_chase.py` made the stand-ins and are kept only as the source of the reference pictures: do not run them again, they would overwrite his forms.
- Prompts: `docs/Nampulkafe_persecucion_Gemini.docx` (44), which replaces the pages about his forms in `Nampulkafe_final_Gemini.docx`.
- Master copy: checkpoints "La persecución · ..." (each place) and "La batalla · forma 1 to 5" (straight to each fight).

