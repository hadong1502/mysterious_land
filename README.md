# Mysterious Land

`Mysterious Land` is a browser-based classroom adventure game. Four explorers move across a fantasy map, trigger obstacles, answer host-managed questions, and race toward the destination while dealing with monsters, gifts, wizards, health, and mana.

## Project Structure

- `mysterious_land_game.html`: main HTML entry point and UI layout
- `mysterious_land_game.js`: gameplay logic, rendering, audio, and interactions
- `pics/`: image assets and animated effects
- `sounds/`: music and sound effects
- `questions_preloaded.txt`: question content source kept in the repo
- `mysterious_land_quick_guide.pdf`: exported quick-start guide
- `generate_instruction_pdf.py`: script used to generate the guide assets

## Run the Game

No build step is required.

1. Open `mysterious_land_game.html` in a browser.
2. Click `Start`.
3. Click `Begin Adventure`.

If the browser blocks audio autoplay, use the sound control button or interact with the page first.

## Gameplay Summary

- Use `Spin wheel` to choose the active explorer.
- Move with the on-screen directional pad or keyboard:
  - Arrow keys
  - Numpad `8`, `2`, `4`, `6`
- Press `Space` to trigger the wheel when no modal is open.
- Explorers have:
  - `Health`: damage can eliminate them
  - `Mana`: limits movement
- Encounters can trigger:
  - Questions
  - Monsters
  - Gifts
  - Wizard offers
- The host judges answers using the modal controls and can reveal saved answers when available.

## Questions

Questions can be managed in the built-in question panel.

- `Preload questions` loads the embedded preloaded set
- `Add question` lets you create custom prompts, notes, and answers
- `Question to use for the next obstacle` lets you pick a specific unused question or leave selection random

The current app reads preloaded questions from embedded page data, while `questions_preloaded.txt` remains a repo-side source file.

### Designing the Embedded Preloaded Set

The embedded preloaded set lives directly inside `mysterious_land_game.html` in the `<script type="text/plain" id="preloadedQuestionsData">...</script>` block.

Use this format for each question:

```text
Q: Your question goes here
A: Your answer goes here
-
```

Rules:

- Start each prompt line with `Q:`
- Start each answer line with `A:`
- Separate each question block with a line containing only `-`
- Keep each question and answer on a single line
- The loader ignores blocks that do not contain both a `Q:` line and an `A:` line

Example:

```text
Q: What is 7 x 8?
A: 56
-
Q: What process do plants use to make food?
A: Photosynthesis
-
```

Recommended workflow:

1. Draft or revise questions in `questions_preloaded.txt`.
2. Copy the final set into the `preloadedQuestionsData` block in `mysterious_land_game.html`.
3. Open the game and click `Preload questions` to verify the set imports correctly.

## Notes for Editing

- The active app runtime is `mysterious_land_game.html` + `mysterious_land_game.js`.
- The HTML also contains an older inline legacy script block for reference; it is not the main runtime path.

## Quick Guide Generation

`generate_instruction_pdf.py` generates the visual quick guide PDF/PNG. It uses Pillow (`PIL`) and writes:

- `mysterious_land_quick_guide.png`
- `mysterious_land_quick_guide.pdf`

Install Pillow before running the script if you want to regenerate the guide.
