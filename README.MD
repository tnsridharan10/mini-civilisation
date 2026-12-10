# Mini Civilization

Phase 5 of the G0083 Mini Civilization 2D strategy game.

## Run locally

Open `index.html` with the VS Code Live Server extension. The project uses only
browser-native HTML, CSS, and JavaScript; no build step or dependencies are
required.

## Project files

- `index.html` contains the game interface and canvas.
- `styles.css` contains the responsive layout and visual styling.
- `game.js` initializes and saves game progress, renders the five-level path
  and settlement, and handles movement, crystal inventory, and Start/Restart.

## Phase 1–5 scope

Level 1 starts with a score of 0 and 120 food, 80 wood, and 60 stone. Levels
2–5 remain locked; the level definitions and state-driven interface are ready
for future progression rules. The two technology stages are displayed, with
Early Civilization locked. The green settlement now includes a geode outcrop
and glowing crystals. Click a crystal to collect it and add to your score.
Score and collected crystals are saved in the browser. Restart keeps that
progress. Move the explorer with the Arrow keys or W/A/S/D, hover to select a
crystal, and click to collect it. Selection is highlighted, collection count
is shown in the player panel, and the explorer stays within the world bounds.
Position, score, and discoveries are saved. Later levels remain locked;
the inventory groups collected items by crystal type and shows quantity,
description, rarity, and point value. Ruby, Sapphire, Emerald, Amethyst, and
Diamond crystals award points, with rarity bonuses for higher-grade finds.
Timed challenges use cumulative unique-discovery milestones of 5, 10, 15, 20,
and 25 crystals. Each challenge has its own countdown and completion bonus;
retrying does not remove collected crystals or score. The current challenge,
timer deadline, milestone rewards, inventory, player position, and score are
saved in browser storage. Active timers resume after a page refresh. Challenge
durations are 2:00, 1:50, 1:40, 1:30, and 1:20 respectively. Level 2–5 gameplay,
building, and advanced resource collection remain out of scope.

