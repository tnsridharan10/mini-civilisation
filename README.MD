# Mini Civilization

Phase 7 of the G1123 Geode Pantograph browser game.

## Run locally

Open `index.html` with the VS Code Live Server extension. The project uses
browser-native HTML, CSS, and JavaScript; no build step or dependencies are
required.

## Gameplay

Select any unlocked level and collect its crystal target to complete it. The
game includes ten levels with gradually increasing targets and Easy, Normal,
Medium, Hard, and Expert difficulties. Completing a level saves its completion
and highest score, unlocks the next level, and offers Next Level and Replay
Level actions.

Crystal inventory, civilization score, resources, player position, level runs,
level unlocks, completed levels, and high scores are saved in browser storage.
Replaying a level starts a fresh level run without clearing the overall score
or inventory. The timed crystal challenges and sound settings from earlier
phases remain available.

## Project files

- `index.html` contains the game interface, level selection, and canvas.
- `styles.css` contains the responsive layout, level cards, and visual styling.
- `game.js` handles gameplay, level progression, saving, challenges, and audio.
