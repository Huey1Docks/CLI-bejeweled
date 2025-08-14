## Bejeweled CLI Game

A command-line version of the classic Bejeweled game where players swap adjacent gems to match three or more in a row, horizontally or vertically. Cascading combos and a scoring system are included.

## Bejeweled Rules

Bejeweled requires you to match three or more of the same item in a row, either horizontally or vertically, by swapping adjacent items. When matches are made, the matched items disappear, and new items fall from the top to fill the gaps.

Example:

```
 🥝 🍓 🥥 🍇 🍊 🍇 🥝 🍇 🍊
```

Swapping the middle `🍊` with the `🍇` below it will match three `🍇` in a row.

```
 🥝 🍓 🥥
         
 🥝 🍊 🍊
```

The `🍇`s disappear new items fall in from the top to fill in the blank spots.

```
 🥝 🍋 🍊 🥝 🍓 🥥 🥝 🍊 🍊
```

In this case, a new `🥝` fell down, triggering a combo.

```
    🍋 🍊 🍓 🥥 🍊 🍊
```

Again, new items fall in to replace the completed `🥝`s.

```
 🍓 🍋 🍊 🍇 🍓 🥥 🍋 🍊 🍊
```

There are no more matches, so the player can take their next turn.

## Running the game

1. Clone the repository
2. Type `npm install` to install all packages
2. Run `npm start` or `node game.js` to run the game
3. Run `mocha` to run tests

## Feature 
Cursor navigation: Move around the grid using keys `w`,`a`,`s`,`d`.
- Gem selection & swapping: Select gems with the `Enter` key and swap adjacent ones.
- Match detection: Automatically detects horizontal and vertical matches of 3+ gems.
- Cascading combos: Matches trigger cascades where new gems fall in.
- Score tracking: Keep track of your points as combos are made.
- Customizable grid: Default 8x8 grid; size can be adjusted in `game.js`.


## Dev Notes
- Classes
      - Bejeweled: Handles the game grid, initialization, swapping logic, match detection, cascading combos, and score tracking.
      - Cursor: Handles cursor movement and selection of boxes. The cursor calls back to Bejeweled to trigger swaps.
      - Screen: Static API for command-line rendering. Used to update the grid, highlight the cursor, and render messages.


