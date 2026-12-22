# Spire

An original, ad-free incremental tower defense game for phones. A tower holds
the center of a circle while shapes close in. You spend cash on upgrades during
a run and coins on permanent Workshop upgrades between runs.

- **Play:** https://anthonyjansenportfolio.github.io/Portfolio/spire/
  (GitHub Pages, from `main`). On iPhone, open it in Safari, then
  Share → Add to Home Screen.
- **Also published as a Claude artifact** (same `index.html`), which saves
  progress to the player's Claude account.

**Target device: iPhone 16 Pro** (402×874 points, home-screen app), held
upright or sideways. Other screens only need to work, not look perfect.

This file is the developer guide. `CHANGELOG.md` lists what changed in each
version.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: HTML, CSS and JavaScript in one file, no build step. |
| `version.json` | The current version, read by the in-game update check. |
| `CHANGELOG.md` | Release notes, newest first. |
| `sw.js` | Service worker (network first, cached copy when offline). Registered only on `github.io`. |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Home-screen app manifest and icons. |
| `tools/smoke.js` | Smoke test on the iPhone 16 Pro screen, portrait and landscape. |
| `tools/sim.js` | Balance simulator: plays full auto runs and prints the waves reached. |
| `tools/campaign.js` | Playthrough simulator: plays the whole game, Ascensions included, and prints tries per sector. Can start from a save code. |

The repo root also has `.nojekyll`, so Pages serves the files as they are.
The rest of the repo is the owner's data science portfolio (notebooks); leave
it alone.

## Releasing a change

1. Edit `spire/index.html`.
2. Bump the version in **both** places to the same number:
   `const VERSION='x.y.z'` near the top of the script, and `spire/version.json`.
   Fixes bump the last number, new features bump the middle one.
3. Add an entry at the top of `CHANGELOG.md`, written for the player.
4. Run `node spire/tools/smoke.js`. Every line should say PASS.
   If you changed balance, also run `node spire/tools/sim.js` (see Balance).
5. Commit and push to `main`. Pages rebuilds in about a minute. Installed
   copies notice the new `version.json` and show a "Tap to update" button.
6. If the Claude artifact should match, republish `index.html` and
   `version.json` to it.

Keep test screenshots and scratch files out of the repo.

## How the code is laid out

`index.html` order: CSS, then the HTML overlays, then one `<script>` block
wrapped in `{ }`. The script is split by `// ---------- Name ----------`
headers, in this order:

| Section | Contents |
|---|---|
| (top) | `VERSION`, save key `KEY`, number formatting `fmt`, `pct`, `clock`. |
| Upgrades | `UPS`: every upgrade. `d` is the one-line description shown on its card; give every new upgrade one. `v(level)` gives the stat. Workshop levels and in-run levels add together. `ws:true` means Workshop only. |
| Weapons and modifiers | `WEAP` (names, colors), `MODS` (28 modifiers), `WS` (live stats for each weapon from its modifiers), `PICK_EVERY`, `MAXW`. Plasma orbs lead their aim and curve toward shapes (`ORB_V` speed, `ORB_TURN` steering, in `stepWeapons`). |
| Sectors | `SECT`: the 5 sectors, `UNLOCK`, `BOSSNAME`, `applyTheme`. |
| Milestones | `MS`: goals with coin rewards. |
| Save | `fresh()` (save shape), `fix()` (migrates old saves), `persist()`, Claude account sync. |
| Audio | Synthesized with Web Audio, no files. `sfx(name)`, `GAP` (per-sound throttle). Music (0.12.0): `SONGS` holds five original songs, one per sector (`SECT[k].mus.s`). Each has `lb` (lead tonic as a MIDI note), `bpm`, guitar drive `dist` and sections `intro`, `A`, `B`, `C`, `boss`. A section has `ch` (one chord per bar), `mel` (per bar `[step, length, semitones above lb]` on a 16-step bar), `lead` and optional `dbl` voices (`voice()`: vox, synth, shaku, sham, koto, piano, ep, sax, bell), `p` accompaniment parts (`Music.part`: gtr, bass, dr = `DR` drum patterns, tk = `TK` taiko, piano16, pstab, epc, koto, pad, str, brass, chime, crash) and `kime` (band hits on the last bar). `FORM` is the song order; `C+` is the last chorus a key up. `MENU` is the menu piece. `Music.level` (0 menu, 1 waves, 2 boss) switches at bar lines and stays put during picks; `Music.duck` (pause) turns the music down through `AU.mduck`. Melodies are original; keep them that way Mix (0.21.0): `audioInit` builds the buses `AU.lead` (harshness cut, then a compressor), `AU.gtr` (doubled left and right), `AU.pad` (dips on each `kick`), `AU.keys`, `AU.drum` and the shared reverb `AU.rev`. Play melodies through `AU.lead`, never straight to `AU.mus`. `FORM` includes `R`, a rest with no melody (parts in `REST`); `ALT` is the lead for the second verse; `LEV` is the lead level per section. |
| Run state | `run` object, `st(id)` (current stat), costs, `TYPES` (enemies and bosses), `K` (balance knobs), `newRun`, `startWave`, picks, `spawn`. |
| Simulation | `step(dt)`: movement, firing, weapons (`stepWeapons`), damage (`hurt`), kills (`kill`), `autoBuy`, `endRun`. |
| Run end, milestone checks, toasts | `checkMs`, `toast`. |
| Menu art | `MA`, `menuArt(dt)`: the animated scene in `.hero` on the main menu (tower, sector shapes, shots), drawn from `frame` only while `#menu` is shown. Uses the sector's `TH` colors. |
| Rendering | `resize`, `draw`, `drawTower`. Canvas is sized for device pixel ratio. `resize` centers the arena below `#hud`'s top padding and sizes it so the rim rings fit. `draw` paints the health ring (radius `S+7`) and wave-progress arc (`S+16`) around the arena edge; there is no DOM health bar. |
| UI | Upgrade lists, hold-to-buy, menus, settings, pause and close dialogs. |
| Loop | `frame` (fixed 1/60 s steps, times the speed setting), hot-reload snapshot, simulator hook, service worker, version check. |

### Game rules

- **Waves:** a boss every 10th wave (the sector's two bosses alternate; both
  from wave 40). Swarm waves on other multiples of 5. A pick every 3 waves.
- **Picks:** 3 options, each a new weapon (up to 4 extras besides the main
  gun) or a modifier for something already owned. Weapons scale off main gun
  damage times `wmul()` (the Workshop's Weapon power).
- **Enemies:** `sq`, `tri` (from wave 3), `pent` (6), `dia` ranged (9), `hex`
  splits (14), plus `mini` and `shard` children. Movement patterns: straight,
  zig, spiral, orbit, dash, weighted per sector by `SECT[k].mv`.
- **Bosses:** Warden (`boss`), Summoner (`summ`), Forge, Kraken, Prism,
  Eclipse. Behaviors are flags on `TYPES` (`summon`, `fireballs`, `brood`,
  `blink`, `shatter`, `shield`).
- **Sectors:** Nebula, Ember Rift, Deep Tide, Glacier, Solar Core. Each sets
  colors, music, movement mix, its bosses, enemy health and damage multipliers
  (`hm`, `dm`) and a coin multiplier (`cm`). Beating the final boss at wave 25 unlocks the next.
- **Abilities:** Overcharge and Nova, optional auto-use in Settings.
- **Health is fixed per run** (owner's rule): `hp` is Workshop only and
  nothing heals during a run. Don't add regeneration, lifesteal or in-run
  health upgrades. Defense during a run comes from armor, thorns and
  shockwave.
- **Removed on purpose:** offline earnings (the owner didn't want them).
  `fix()` refunds the old upgrade. Don't add them back unless asked.
  Regeneration was also removed (0.9.0) and is refunded the same way.

### Saves

- `localStorage` key `spire.save.v1`. Shape is `fresh()`; always load through
  `fix()` so older saves keep working. Add new fields to `fresh()` with a
  default, and add a migration to `fix()` when you rename or remove something.
- Inside the Claude artifact the save also syncs to the artifact database at
  `data/users/<id>/spire` (the newest copy wins), and `claude.hot` keeps a run
  going across page updates. All `self.claude` use is optional, so the
  GitHub Pages copy works without it.

## Winning (0.22.0)

- Wave `UNLOCK` (25) is the sector's final boss, `finBoss(k)` (the first entry in its `bosses`). `startWave` marks it `e.fin=1`; `finPhase` raises that to 2 and 3 at two thirds and one third health, with a guard (`e.gd`) that blocks damage. The wave timer waits while it lives.
- `finDown` saves the clear at once (`save.clr[k]`), empties the arena and, the first time only, opens the `#win` screen through `R.vicT`. Clearing sector 4 also fills `save.won`.
- `unlocked(k)` needs the previous sector cleared. `save.unl` keeps sectors open for saves from before 0.22.0 (set once in `fix`).
- Tune with `K.fb` (boss health per sector) and `K.fs` (size). Targets: a new tower with a little Health beats The Warden, and a tower that dies around wave 32 in Solar Core beats The Eclipse about three times in four.

- **Fight length (0.23.0):** `K.ft` is the fewest seconds at 1× a final boss lasts. `step` refills `e.bud`, the health it may lose, and `hurt` spends it. Flat health can't do this job: enough to slow a strong tower walls a new one. Because fights are long, a final boss slams once and falls back, and `K.fd` scales its damage. Every final boss uses the same volley; the Forge's normal fireballs are off then, or it hits twice as hard as the rest.

## Ascension (0.23.0)

- `ASC` lists the tiers (0 is the normal game). `h` and `dm` are relative to normal Solar Core and are spread over the sectors by `ASC_S` and `ASC_D`; `cm` multiplies the sector's coins. Read them through `secHm`, `secDm` and `secCm`, never `SECT[k].hm` directly.
- `save.asc` is the chosen tier, `save.ascMax` the highest open one, `run.asc` the tier of the current run. `tier(t)` returns the `sb` and `clr` of a tier: tier 0 is `save` itself, the others live in `save.at[t]`.
- Twists check the tier: elites (`e.el`), Rush and boss pairs in `spawn` and `startWave`, Splitters in `kill`, the called-in boss in `finPhase`, Fury in `step`.
- Weapon picks stay at one every 3 waves. The owner turned down more frequent picks because they break the flow.
- Balance with `node spire/tools/campaign.js 5 130 3 <save code file>`. On full auto with random picks, a tower that has just won clears a tier in roughly 10-25 runs for the first three and 25-40 or more for the last two, and maxes every capped upgrade by about run 35. A new save wins the normal game in about 12-14 runs.

## Art (0.20.0)

Everything is painted on canvas in the `Art` section; there are no image files.

- `spireArt(c, r, o)` draws the tower and `weaponArt(c, k, r, t, aim, ev)` each weapon. Both are used in the arena, on the menu and (via `icon`) in the UI. `podPos(w)` is where a weapon sits.
- `sprite(kind, r, col)` paints a shape once and caches it; `drawEnemy` places it. Bosses rotate, and their eye is drawn on top.
- `paintScene(k, w, h)` paints a sector background (50-110 ms), cached by `sceneFor`. `menuBg` shows it on `#bgArt` whenever `body.idle`; `draw` uses it under the arena with a dark veil for contrast. `ambient` adds moving particles.
- A new sector needs an entry in `SCN`, a branch in `paintScene` and colors in `ambient`. A new Workshop upgrade needs an icon path in `UIC`.

## Feel and run systems (0.19.0)

- **Last Stand** (`lastStand`, `LS_AT`, `LS_T`): once per run (`run.ls`). It caps the hit and shields (`run.inv`); it must never heal.
- **Evolutions** (`EVO`, `EVO_AT`): `choose()` sets `run.evo[w]`; the effects live in `stepWeapons` (main gun: in `step`).
- **Damage by source:** `hurt` credits `run.src[dsrc]`. Set `dsrc` before dealing damage from anything new, then put it back to `'gun'`. Frostbite's extra damage is credited to Cryo.
- **Slow motion:** `run.slow` is real seconds at 20% speed. **Rush:** `rushing()` doubles easy waves through `gspd()`, on top of the chosen speed. `#bSpeed` only ever shows the chosen speed; the boost shows as "» FAST" next to WAVE.
- **Death scene:** `endRun(false)` sets `run.endT`; `frame` plays effects with `fxStep` until it runs out, then shows the summary.
- With the owner's Workshop these add about 2-3 waves in each sector.

## Upgrade caps

Workshop and in-run levels add together. `wsMax(u)` (= `u.max`) limits Workshop
levels; `cap(u)` limits the total in a run. An upgrade with `capUp` (Range only)
gains that many extra cap levels per Workshop level: Range tops out at 90m plus
0.22m per Workshop level, 99m at level 45. Keep it under 100m, the arena edge.

Workshop prices (`wsPrice`): ×1.17 per level. Upgrades with a max switch to ×1.04
after level 30 (`WC_K`, `WC_G`) so every max is reachable. Upgrades without a max
keep ×1.17, which is what stops them from running away. `save.wc` marks saves that
already got the 0.23.0 refund.

## Balance

All difficulty knobs are in `K` (Run state section) plus the per-sector `hm`,
`dm` and `cm`. Enemy health is `hpm(wave)`, damage `dmm(wave)`, cash
`cashm(wave)`.

Measure, don't guess: `node spire/tools/sim.js <sector> <coins,...> <runs>`
spends that many Workshop coins, plays on full auto with auto-abilities and
random picks, and prints the waves reached. Measured in Nebula (0.16.0):

| Workshop coins | Wave reached |
|---|---|
| 0 | ~13–34 (varies a lot) |
| 100 | ~37–41 |
| 500 | ~41–46 |
| 10,000 | ~56–61 |
| 100,000 | ~70 |
| 1,000,000 | ~74–81 |

Solar Core: ~32 at 100,000 coins, ~41 at 1,000,000.

Health growth has knees at waves 10 (`K.hg2`) and 20 (`K.hg3`), damage growth at
wave 12 (`K.dg2`). Tune them together: slower health growth alone lets runs reach
waves where one hit kills, which makes deaths sudden. The Cryo radius is a share
of Range; a small fixed radius did nothing because shapes died outside it.

Weapon share (0.14.0): with four extra weapons, they do about half of all
damage. Weapons scale with main gun Damage and, through `wfire()`, with fire
power to the power `K.wf`. Raising `K.wf` gives them a bigger share but lengthens runs,
so retune `K.hg2` and the sector `hm` after changing it. Bosses use `K.bs` (size)
and `K.bh` (health).

Watch for crowd control that can stall enemies forever (knockback and slows
are capped for this reason) and for anything that scales with enemy health,
which makes runs endless.

## Phone gotchas

- **Speed and effects (0.17.0):** 1× runs `TS`=4 game seconds per real second (the owner found anything slower too slow); the button cycles `SPEEDS`, stored in `save.set.spd`. In `step` and `stepWeapons`, game rules use `dt` (game seconds) and anything only for show (particles, bolts, blasts, rings, numbers, banners, flashes) uses `vdt`, which is real time. Keep new effects on `vdt`, or they flicker past. Divide any time shown to the player by `TS`.
- **Canvas size:** the canvas must stay `width:100%;height:100%` with its
  pixel size set from `devicePixelRatio`, or the tower drifts off center on
  iPhones.
- **Top blur (iOS home-screen app):** *Since 0.15.2 the band is off* (`--blur:0px`
  in the standalone media query): the owner changed iPhone settings to stop the
  blur. Set `--blur` back to `40px` if it returns. History: iOS blurs roughly the top 40pt of the
  app's own area, just below the status bar. The status bar meta tag made no
  difference on the owner's iPhone (screenshots of 0.6.3 and 0.7.2 matched to
  the pixel, so `env(safe-area-inset-top)` is 0 and iOS draws the status bar
  itself). The fix was an extra 40px of top padding on `#hud` and `.ov` inside
  `@media (display-mode:standalone)`. The wave counter was blurred at 72–96pt
  from the top of the screen and the health bar was sharp at 101pt.
  Keep `viewport-fit=cover` and the `env(safe-area-inset-*)` padding for other
  devices.
- **Reinstalling wipes the save:** each home-screen install has its own
  storage. Settings → Transfer gives a save code (`SPIRE1:` + base64 JSON) to
  copy out and load back in. Keep `decSave` able to read old codes.
- **Audio** starts on the first tap (`audioInit`). The iPhone silent switch
  mutes it. iOS only unlocks audio when a finger lifts, so `audioInit` listens
  to `pointerup`, `touchend` and `click` too; with `pointerdown` alone the
  music waited for a second tap (fixed in 0.13.0).
- **Canvas rule:** the global `canvas{position:absolute;inset:0}` style fills
  the nearest positioned parent. The menu art canvas `#mArt` relies on it inside
  `.hero` (`position:relative`); any other new canvas needs a positioned parent too.
- **Updates:** `sw.js` is network first, so a reload gets the new build. The
  in-game check fetches `version.json` (skipped on `file://`).
- **Overlays:** between runs (`body.idle`) overlays are opaque so the HUD never
  peeks out above a card; during a run they only dim the game. No
  `backdrop-filter` blur, which looked like a rendering bug at the top.
- **Barrels:** `BSP` sets the side-by-side spacing. Each barrel fires a bullet
  every shot (`multi` = bullets per shot), sharing targets when there are fewer
  shapes than barrels.
  Bullets fly straight (`leadAim` aims ahead using each shape's smoothed
  `vx`/`vy`). Homing only comes from the `g_guide` modifier; keep it that way,
  the owner asked for straight shots by default.
- **HUD (0.10.0):** `#hud` sits inside `#stage`, over the canvas, with the wave in the top left corner and cash and coins in the top right. Its top padding keeps the iOS blur band clear, and `resize` reads that padding. Controls (`#ctl`) and abilities (`#abil`) are columns in the bottom corners, where the round arena leaves room.
- **Landscape (0.15.0):** one `@media (orientation:landscape) and (max-height:600px)`
  block in the CSS. `#app` becomes a row: `#stage` on the left, `#panel` as a
  right-hand column.
- **Arena fit (0.15.2, both orientations):** `#ctl` is a 2×2 grid and `#abil` a
  row in the bottom corners. `resize` tries arena centers from the middle upward
  and keeps the biggest arena whose rim clears `#ctl`, `#abil`, `#hw` and `#hm`. The
  menu card's two `.mcol` wrappers are `display:contents` in portrait and
  columns in landscape. The standalone 40px top band is dropped in landscape,
  since iPhones hide the status bar there. On the 16 Pro iOS reserves 62px on
  both sides in landscape, but the Dynamic Island only reaches ~48px in, so the
  stage margin and panel padding use the inset minus 14px. Test at 874×402.
- **Closing:** a home-screen web app can't close itself on iOS. The ✕ button
  ends the current run instead.
