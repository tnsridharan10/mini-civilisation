# Mini Civilization

Phase 1 foundation for the G0083 2D strategy game.

## Run locally

Open `index.html` with the VS Code Live Server extension. The project uses only
browser-native HTML, CSS, and JavaScript; no build step or dependencies are
required.

## Project files

- `index.html` contains the game interface and canvas.
- `styles.css` contains the responsive layout and visual styling.
- `game.js` initializes the Level 1 state, renders the five-level path and
  settlement, and handles Start/Restart.

## Phase 1 scope

Level 1 starts with a score of 0 and 120 food, 80 wood, and 60 stone. Levels
2–5 remain locked; the level definitions and state-driven interface are ready
for future progression rules. The two technology stages are displayed, with
Early Civilization locked. Start begins the settlement overview animation;
Restart restores the initial state. Player movement, resource collection,
building, and level completion are intentionally not part of Phase 1.
