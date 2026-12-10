# Mini Civilization

Phase 8 of the G1123 Geode Pantograph browser game.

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

## Geode puzzle and pantograph studio

Complete five guided geode drawing challenges or switch to free drawing. The
studio supports mouse, pen, and touch input; pencil and eraser tools; eight
geometric and crystal patterns; colour and brush controls; undo and redo; and
clear/reset actions. Pantograph controls repeat or mirror each stroke at an
adjustable scale. Puzzle completions and best accuracy are saved, and rewards
are added to the existing civilization score without changing level progress
or crystal inventory.

## Project files

- `index.html` contains the game interface, level selection, geode studio, and canvases.
- `styles.css` contains the responsive layout, level cards, drawing tools, and visual styling.
- `game.js` handles gameplay, level and puzzle progression, drawing, saving, challenges, and audio.
