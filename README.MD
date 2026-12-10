# Mini Civilization

Phase 2 of the G0083 Mini Civilization 2D strategy game.

## Run locally

Open `index.html` with the VS Code Live Server extension. The project uses only
browser-native HTML, CSS, and JavaScript; no build step or dependencies are
required.

## Project files

- `index.html` contains the game interface and canvas.
- `styles.css` contains the responsive layout and visual styling.
- `game.js` initializes and saves game progress, renders the five-level path
  and settlement, and handles crystal interactions and Start/Restart.

## Phase 1 and 2 scope

Level 1 starts with a score of 0 and 120 food, 80 wood, and 60 stone. Levels
2–5 remain locked; the level definitions and state-driven interface are ready
for future progression rules. The two technology stages are displayed, with
Early Civilization locked. The green settlement now includes a geode outcrop
and glowing crystals. Click a crystal to collect it and add to your score.
Score and collected crystals are saved in the browser. Restart keeps that
progress. Player movement, building, and level completion remain out of scope.
