# Spire changelog

The version shows on the main menu and in Settings. To release a new version,
change `VERSION` in `index.html` and `version` in `version.json` to the same
number, then add an entry at the top of this file.

Numbering: the last number goes up for fixes (0.6.1 → 0.6.2), the middle
number for new features (0.6 → 0.7).

## 0.23.1

- **Save codes load even if your phone changes the start.** A code that begins with `spire1:` instead of `SPIRE1:` now works.
- The save code box asks the phone not to autocorrect what you paste.

## 0.23.0

- **Ascension.** Winning the game now opens five harder tiers. Replay the five sectors with your whole Workshop, for more coins. Each tier adds a twist and keeps the earlier ones:
  1. **Elites:** some shapes wear a crown. They are bigger, tougher and worth far more cash. Coins ×2.
  2. **Rush:** shapes move 25% faster. Coins ×3.
  3. **Splitters:** squares break into two smaller ones. Coins ×4.5.
  4. **Double trouble:** bosses come in pairs, and final bosses call for help. Coins ×6.5.
  5. **Fury:** shapes below half health charge at the tower. Coins ×9.
- Pick a tier with the new Ascension button on the main menu. Each tier keeps its own best waves and cleared sectors. If you have already won, Ascension 1 is open now.
- **Every Workshop max is within reach.** Upgrades with a max get only slightly more expensive after level 30. Maxing Attack speed from level 31 used to cost 155 million coins and now costs about 160,000.
- **Refund:** if you paid the old prices for levels past 30, you get the difference back in coins the first time you open this version.
- **Final bosses put up a fight.** However strong your tower is, a final boss now lasts at least 15 seconds at 1×. They slam the tower and fall back instead of standing on it, and each hit is lighter to match the longer fight.
- The Forge no longer fires twice as many shots as the other final bosses.
- New coin rewards for completing each Ascension.

## 0.22.0

- **You can win now.** Wave 25 in every sector is a final boss: The Warden, The Forge, The Kraken, The Prism and The Eclipse. Beat it to clear the sector and open the next one.
- **Beating The Eclipse in Solar Core wins the game,** with an ending that shows your total time and runs.
- Final bosses are bigger, wear a gold crown and fire volleys. At two thirds and one third health they guard, fall back, call in shapes and speed up. The wave waits until one of you falls.
- After any win you can keep going in endless mode, or go straight to the next sector.
- The menu has a map of the five sectors and your current goal. If a final boss beats you, the summary shows how much health it had left.
- New coin rewards for clearing each sector.
- Sectors you had already unlocked stay unlocked, but their final bosses still need beating.

## 0.21.0

- **Music polish.** Same songs and melodies, smoother sound.
- The voice, sax and synth leads were rebuilt to be warmer, and no longer blare like an electronic trumpet.
- Melodies are played with softer and louder notes instead of every note at full volume.
- Each song now has a short rest after the first chorus, and a different instrument plays the second verse.
- Guitars are spread left and right, everything sits in a shared room echo, and pads dip slightly with the kick drum.

## 0.20.1

- Fixed the speed button glitching during easy waves. It now always shows the speed you picked, and tapping it always changes the speed. The automatic boost through easy waves shows as "» FAST" next to the wave counter instead.

## 0.20.0

- **New art everywhere.**
- **The tower is a real turret:** armored platform, turning gun head with long barrels that recoil, a glowing reactor that shows your health color, and more armor plates as your Damage level goes up.
- **Every weapon has its own model** mounted on the tower: missile rack, Tesla coil, laser emitter, plasma chamber and ice crystal. Beams, lightning and missiles now come from the weapon itself.
- **Painted backgrounds** for all five sectors, behind the menus and the arena: a ringed planet, a volcano, sunbeams and tentacles, an aurora over snowy peaks, and a burning sun. Dust, embers, bubbles, snow and sparks drift through them.
- **Shapes are cut gems,** and bosses are spiked, armored and keep an eye on you.
- New main menu with the armed tower and a new title. Weapon picks, the Weapons tab, the run summary and the Workshop have icons.

## 0.19.0

- **Last Stand.** Once per run, the hit that would drop you under 25% health stops there. Everything is thrown back and the tower is shielded for a moment. It never gives health back.
- **Weapon evolutions.** Collect 5 modifier levels for a weapon and it evolves. Pick cards show how close you are.
  - Missiles: **Nuke**, a giant warhead every 4th volley.
  - Tesla coil: **Thunderstorm**, lightning strikes from above.
  - Laser: **Meltdown**, shapes killed by the beam explode.
  - Plasma: **Supernova**, orbs detonate after passing through 3 shapes.
  - Cryo field: **Flash freeze**, everything in the field freezes solid every few seconds.
  - Main gun: **Starburst**, bullets in every direction every 12th shot.
- **Long shots.** Bullets do up to about 60% more damage to far shapes.
- **Bosses feel like bosses:** health bars on screen, and a slow-motion finish when one falls.
- **Rerolls.** Two per run for weapon picks, plus one for every boss you defeat.
- **Faster start.** Waves below half your best run at double speed until something hits you. You can turn it off in Settings.
- The tower now explodes before the summary shows, and the summary lists what finished you off and how much damage each weapon did.
- Hits on the same shape add up in one damage number instead of piling up, and the barrels kick when they fire.

## 0.18.0

- **Workshop Range raises your max.** Each Workshop level now also raises the most Range you can reach in a run, from 90m up to 99m. Before, Workshop and in-run levels shared a fixed 90m max, so permanent Range only saved a little cash.
- Upgrades with a max now show it, like "Lv 32/45", in the Workshop and during a run. The Workshop also explains how permanent and in-run levels add together.

## 0.17.0

- **The old 4× speed is now the normal 1×.** The speed button switches between 1×, 1.5× and 2×. The slower speeds are gone. Everyone starts at the new 1×, so if you played at 4× nothing feels different.
- Times now match the new speed: ability cooldowns, Attack speed, Shockwave, run time and play time are all shown in real seconds at 1×. Nothing got stronger or weaker.

## 0.16.0

- **Cryo field works now.** The field covers 60% of your Range and grows as you upgrade Range. It used to be so small that shapes died before touching it. Wider field now adds 15% per level.
- **More progress late in a run.** Shapes gain health more slowly after wave 20, so Workshop upgrades take you noticeably further.
- **Less sudden deaths.** Shape damage grows more slowly after wave 12, and Glacier and Solar Core shapes hit less hard, so your health usually drains over a longer stretch instead of vanishing.
- **You can see your weapons at 4× speed.** Lightning, explosions, shockwaves, sparks, damage numbers and banners now stay on screen just as long at 4× as at 1×. Only the fight speeds up.
- Less flicker: shapes no longer flash white nonstop when hit, the tower turns smoothly between targets, and bullets leave longer streaks at high speed.

## 0.15.2

- Held upright, the arena no longer runs under the buttons. Auto, speed, pause and close now sit in a 2×2 block in the bottom-right corner, and Overcharge and Nova sit side by side in the bottom-left. The arena keeps its full size.
- The empty band at the top of the home-screen app is gone (you turned off the iPhone blur in Settings), so the wave counter and the game sit higher.

## 0.15.1

- Landscape fits the iPhone 16 Pro better: less empty space beside the Dynamic Island, a wider upgrade column with readable tabs, and a bigger arena.

## 0.15.0

- **Landscape layout.** Turn your phone sideways and the game now uses the whole screen: the arena sits on the left at full height and the upgrades run down the right side. The arena sizes itself so the buttons in the corners never cover its edge.
- The main menu splits into two columns in landscape, and the Workshop, weapon picks and Records use the extra width.
- Workshop cards no longer overlap each other on short screens.

## 0.14.0

- **Extra weapons matter much more.** They used to get stronger only from the main gun's Damage, so by mid-run the main gun did about 90% of the work. Now they also grow with your Attack speed, Extra barrels and crits. With four weapons they do about half of your damage.
- To keep the challenge the same, shapes gain health a little faster after wave 10. Deep Tide, Glacier and Solar Core shapes also have more health. Your best runs should end around the same wave as before.
- **Bosses are bigger and tougher:** 50% larger and 60% more health.

## 0.13.0

- **Plasma is much better at hitting things.** Orbs now aim ahead of moving shapes, curve toward them in flight, fly faster and are a bit bigger. After passing through a shape, an orb turns toward the next nearby one. Each hit does a little less damage so Plasma doesn't outshine the other weapons; overall it now does about as much damage as Missiles.
- The main menu has an animated scene: the tower holding off the selected sector's shapes, in that sector's colors.
- Music now starts on your first tap on iPhone. Before, it often waited until a later tap, which could take several seconds. It also comes back right away after you switch away from the app and return.

## 0.12.0

- Every sector now has its own song, with its own melody, chords, scale and instruments:
  - **Nebula:** anime-opening J-pop rock with a voice-like lead and fast piano runs.
  - **Ember Rift:** Japanese-style rock with a shamisen lead, shakuhachi, taiko drums and heavy guitar.
  - **Deep Tide:** 80s Japanese city pop with electric piano, slap bass, a sax lead and brass.
  - **Glacier:** koto and shakuhachi over a slow electronic beat.
  - **Solar Core:** a fast song with a rapid-fire lead and piano riffs. Its last chorus jumps up a key.
- Each sector has its own boss theme.
- Songs build up to the chorus with a band hit, and play through twice before starting over. The last chorus goes up a key.
- The music now keeps playing at full volume while you pick a weapon. Pausing turns it down instead of cutting the band out.
- The menu has its own slow koto and shakuhachi piece.

## 0.11.0

- New music: an original instrumental J-rock song for each sector, with guitar, bass, drums, piano and a lead melody. Each song has an intro, verse, build-up and chorus.
- Bosses have their own faster, heavier theme. When a boss falls, the music jumps back in at the chorus.
- The menu plays a soft piano version of the sector's chorus.
- Picks and pauses no longer restart the music: the song keeps going quietly and comes back in where it was.
- Each sector has its own key, tempo and sound: Nebula is classic rock, Ember Rift is fast and heavy, Deep Tide is slower and half-time, Glacier is dance-rock with a bell lead, Solar Core is the fastest.

## 0.10.0

- New game screen with a bigger arena. The top bar is gone: the edge of the arena is now your health bar, and the gold arc around it fills as the wave goes on (orange before a boss).
- Wave number sits in the top left corner, cash and coins in the top right, and your health number shows under the tower.
- Auto, speed, pause and close moved to a column on the right, near your thumb. Overcharge and Nova stack on the left.
- Upgrades during a run are now compact rows, so the panel takes less room. Upgrades you can afford have a brighter outline.
- Shapes glow and leave short trails, the arena has a finer grid with marks around its edge, and the screen edges are darker.

## 0.9.1

- Every upgrade card now says what the upgrade does.
- Workshop cards no longer stretch to fill the screen, values wrap instead of being cut off, and upgrades you can't afford yet are easier to read.

## 0.9.0

- Health is now fixed for each run. Nothing heals the tower or raises its health during waves.
- Health is a Workshop upgrade only. Regeneration is gone, and coins spent on it were refunded.

## 0.8.0

- Main gun bullets now fly in straight lines, aimed ahead of where the shape is moving. A bullet that misses keeps going and can hit something else.
- New main gun modifier in picks, **Guided rounds** (2 levels): bullets curve toward their target, gently at level 1 and sharply at level 2.

## 0.7.3

- The home-screen app now leaves an empty band at the top, where iOS blurs the screen, so the wave counter sits below it.

## 0.7.2

- The status bar is now solid, and the game starts below it, so iOS has nothing to blur. Takes effect after removing Spire from the home screen and adding it again.
- Settings → Transfer: copy a save code and load it into another install, so progress survives reinstalling.

## 0.7.1

- Moved the top bar further down. iPhones blur a strip below the status bar in home-screen apps, and the wave counter sat inside it.

## 0.7.0

- Extra barrels now sit side by side, and every barrel fires its own bullet on every shot, even at a single target.
- Menus between runs now cover the whole screen, so the blurred game no longer shows at the top. Dialogs during a run dim the game without blurring it.
- Behind the scenes: developer guide (`README.md`), test tools, and no update check when opened as a local file.

## 0.6.3

- Added a close button (✕) next to pause. It asks before ending the run, and you keep the coins earned.

## 0.6.2
- Version number on the main menu and in Settings.
- "Tap to update" button appears when a newer version is online.

## 0.6.1
- Top bar no longer sits under the iPhone status bar (it was blurred).

## 0.6.0
- Picks every 3 waves offer 3 choices: new weapons or modifiers.
- 27 modifiers across the five weapons and the main gun, replacing the cash
  upgrade trees for weapons.
- Main gun bullets leave from each barrel tip.

## 0.5.0
- Five sectors (Nebula, Ember Rift, Deep Tide, Glacier, Solar Core), each
  with its own colors, music, enemy movement and bosses.
- Enemy movement patterns: straight, zig-zag, spiral, circling, dashing.
- New bosses: the Forge, the Kraken, the Prism, the Eclipse.
- Removed offline earnings.

## 0.4.0
- Extra weapons: Missiles, Tesla coil, Laser, Plasma, Cryo field.
- Difficulty rebalanced with a simulator.

## 0.3.0
- Music and sound effects.
- Overcharge and Nova abilities, milestones, Records screen, hold-to-buy.

## 0.2.0
- Tower stays centered on high-resolution phone screens.

## 0.1.0
- First playable version.
