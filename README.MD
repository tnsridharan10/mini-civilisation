# G1123 – Geode Pantograph

Phase 20 final integration of the G1123 – Geode Pantograph browser game.

## Run locally

Open `index.html` with the VS Code Live Server extension. The project uses
browser-native HTML, CSS, and JavaScript; no build step or dependencies are
required.

## Gameplay

Select any unlocked level and collect its crystal target to complete it. The
game now includes fifteen levels with gradually increasing targets and Easy,
Normal, Medium, Hard, and Expert difficulties. Levels 11–15 introduce the
Crystal Cave, Underground Mine, Ice Crystal World, Magical Forest, and Diamond
Kingdom. Each new environment has its own background, crystal layout,
decorations, and increasingly challenging barriers and moving hazards. Hidden
crystals reveal as the explorer approaches; gold-halo crystals award extra
points. Move with the arrow keys or WASD and collect crystals nearby.

Each level has a timed crystal objective and bonus. The level timer starts with
gameplay, can be paused and resumed, and saves its elapsed time. The bonus
countdown warns when time is low; if it expires, the level remains playable and
can still be completed normally. The Time Bonus power-up extends active
countdowns. Replaying a level starts a fresh timed run.

Completing a level saves its completion and highest score, unlocks the next
level, and offers Next Level and Replay Level actions. Crystal inventory,
civilization score, resources, player position, level runs, level unlocks,
completed levels, and high scores are saved in browser storage.
Ruby, Sapphire, Emerald, Amethyst, and Diamond base scores are 10, 15, 20, 25,
and 50 points respectively; rarity, timed objectives, missions, and achievements
can add bonuses. The completion summary includes score, crystals, crystal
points, time, bonus points, and newly unlocked achievements.

Replaying a level starts a fresh level run without clearing the overall score
or inventory. Pause & Save pauses the current run without resetting progress.
Timed crystal challenges and sound settings remain available.

A crystal can satisfy a replay's level objective, but its score, inventory
quantity, achievement progress, and discovery statistics are awarded only on
the first collection. This prevents farming rewards by replaying levels.

## Audio

Procedural magical background music and ambient tones change with each
environment, including Crystal Cave, Underground Mine, Ice Crystal World,
Magical Forest, and Diamond Kingdom. Crystal types, power-ups, movement,
bonuses, level unlocks, victories, and timed challenge endings have sound
effects. Music and effects can be switched independently, adjusted separately,
and are saved in browser storage. Audio starts after a player interaction to
respect desktop and mobile browser playback restrictions.

## Power-ups

Each level has a one-time glowing power-up pickup. Collect it by walking close,
then activate it from the Power-ups panel. Speed Boost increases movement
speed, Crystal Magnet gathers nearby visible crystals, Shield Power lets the
explorer pass moving hazards without their five-point collision penalty, and
Double Score doubles gameplay points for a limited time. Time Bonus adds 30
seconds to active timers. Inventory, collected pickups, and active effect
deadlines are saved with the existing game progress.

## Game shop and crystal exchange

Open the Shop from the game header to exchange available crystals for items.
Power-ups can be bought in quantities of one, two, or five and then activated
from the existing Power-ups panel. Avatar and accessory purchases unlock and
equip those customizations; one-time items cannot be bought twice. The Mystery
Geode Cache awards a random crystal bundle or bonus points.

| Item | Price |
| --- | --- |
| Speed Boost | 20 Ruby |
| Crystal Magnet | 25 Sapphire |
| Shield Power | 30 Emerald |
| Time Bonus | 35 Amethyst |
| Double Score | 2 Diamonds |
| Prismatic Warden special avatar | 100 Ruby |
| Prismatic Crown accessory | 12 Amethyst |
| Geode Backpack accessory | 20 Sapphire |
| Forest Moth Companion accessory | 25 Emerald |
| Mystery Geode Cache | 50 Ruby |

The shop shows each crystal balance, insufficient-balance and owned states,
purchased inventory, and recent purchase history. Purchases, unlocks, and shop
rewards are saved in the existing player save. Spending reduces the available
shop balance without removing crystal discovery records or changing collection
achievements. No real-money purchases are used.

## Leaderboard and player ranking

The Leaderboard button shows this browser's saved player record only. The game
does not have a shared backend, so these records are not presented as global or
multiplayer rankings. Categories cover the local all-time high score, best
saved daily score today and over the last seven days, highest level score,
crystals collected, and levels completed.

Rank titles are score-based local milestones:

| Rank | Title | Score required | One-time reward |
| --- | --- | ---: | --- |
| 1 | Diamond Champion | 7,000 | 800 points and 1 Diamond |
| 2 | Crystal Master | 3,500 | 400 points and 1 Emerald |
| 3 | Ruby Expert | 1,500 | 200 points and 1 Sapphire |
| 4 | Sapphire Explorer | 500 | 100 points and 1 Ruby |
| 5 | Emerald Hunter | Starting rank | — |

Rank progress, previous rank, claimed rank rewards, and rank badges are saved
with player progress. Crystal rewards enter the existing inventory and shop
balance; ranking rewards are one-time and use no real-money payments.

## Daily missions and achievements

Five missions track crystals collected, distinct puzzles completed, pattern
stamps, and gameplay points. Their progress resets at local midnight and is
saved for the current day. Mission rewards are added to the existing score,
without counting reward points toward the daily points goal.

Twelve permanent achievements award one-time score bonuses, including Crystal
Collector, Ruby Hunter, Diamond Master, Level Explorer, Speed Champion, and
Power-Up Expert. Existing crystal, score, and level progress is used to qualify
on returning saves. Puzzle replays count toward the ten-clear Geode Master
badge; one-time puzzle rewards remain unchanged. Achievement and mission
progress share the existing browser save.

## Daily login rewards

Claim one login reward per local calendar day:

| Login day | Reward |
| --- | --- |
| 1 | 10 Ruby crystals |
| 2 | 15 Sapphire crystals |
| 3 | 20 Emerald crystals |
| 4 | 25 Amethyst crystals |
| 5 | 2 Diamond crystals |
| 6 | 50 bonus points |
| 7 | A mystery box with a random crystal bundle or bonus points |

Seven consecutive claims also award an exclusive Prismatic Crystal and 100
bonus points. Claims, streaks, mystery outcomes, weekly progress, and reward
history are saved with the existing player data. Login crystals appear in the
existing inventory but do not count as gameplay discoveries or achievement
progress.

## Player profile and statistics

Set a display name and choose a geode-themed avatar, then customize the
explorer's character style, color, outfit, accessory, and visual effect. The
selected avatar and username appear during gameplay. Profile edits save
automatically, with Edit Profile, Save Changes, and Back to Game controls.
Profile reset restores only the name and avatar; it preserves customization,
game progress, and records. The dashboard summarizes levels, crystals, score,
puzzles, drawings, missions, achievements, playtime, and level-by-level
performance, and keeps a daily score chart and recent crystal-find records in
the existing save.

## Geode puzzle and pantograph studio

Complete five guided geode drawing challenges or switch to free drawing. The
studio supports mouse, pen, and touch input; pencil and eraser tools; eight
geometric and crystal patterns; colour and brush controls; undo and redo; and
clear/reset actions. Pantograph controls repeat or mirror each stroke at an
adjustable scale. Puzzle completions and best accuracy are saved, and rewards
are added to the existing civilization score without changing level progress
or crystal inventory.

## Project files

- `index.html` contains the game interface, audio settings, power-up and crystal inventories, game shop, local leaderboard, level and performance dashboards, level summary, login rewards, missions, achievements, geode studio, and canvases.
- `styles.css` contains the responsive layout, profile, reward, shop and leaderboard cards, power-up controls, charts, level cards, drawing tools, badges, and visual styling.
- `game.js` handles gameplay, timers, scoring, power-ups, crystal purchases, local ranking, profile, login rewards and statistics, level and puzzle progression, missions, achievements, drawing, saving, challenges, and procedural audio.

## Final integration

The final release keeps gameplay and profile data in the existing browser save.
The fifteen levels include the five distinct late-game environments; level
selection, completion, replay, power-ups, challenges, rewards, shop, profile,
achievements, leaderboard, and the drawing studio are available from the same
page. Music and sound preferences use their existing separate browser setting.
The leaderboard is local to this browser and is not a shared multiplayer
ranking. No build step, external assets, or real-money purchases are required.
