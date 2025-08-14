const Screen = require("./screen");
const Cursor = require("./cursor");

class Bejeweled {
  constructor(width = 8, height = 8) {
    this.width = width;
    this.height = height;
    this.grid = [];
    this.score = 0;

    for (let r = 0; r < this.height; r++) {
      const row = [];
      for (let c = 0; c < this.width; c++) {
        row.push(Bejeweled.getRandomFruit());
      }
      this.grid.push(row);
    }

    this.cursor = new Cursor(this.height, this.width, this.grid);

    // Bind swap handling from cursor to bejeweled
    this.cursor.onSwap = (pos1, pos2) => {
      this.swap(pos1[0], pos1[1], pos2[0], pos2[1]);
    };

    Screen.initialize(this.height, this.width);
    Screen.setGridlines(false);
    this.updateScreenGrid();
    this.cursor.setBackgroundColor();
    Screen.render();

    // Controls
    Screen.addCommand('w', 'Move up', () => this.moveCursor('up'));
    Screen.addCommand('s', 'Move down', () => this.moveCursor('down'));
    Screen.addCommand('a', 'Move left', () => this.moveCursor('left'));
    Screen.addCommand('d', 'Move right', () => this.moveCursor('right'));
    Screen.addCommand('return', 'Select/Swap', () => {
      this.cursor.enter();
      this.updateScreenGrid();
    });
  }

  moveCursor(direction) {
    this.cursor.resetBackgroundColor();
    this.cursor[direction]();
    this.cursor.setBackgroundColor();
    this.updateScreenGrid();
  }

  updateScreenGrid() {
    for (let r = 0; r < this.height; r++) {
      for (let c = 0; c < this.width; c++) {
        Screen.setGrid(r, c, this.grid[r][c] || ' ');
      }
    }
    Screen.setMessage(`Score: ${this.score}`);
    Screen.render();
  }

  swap(r1, c1, r2, c2) {
  // Only allow swap if cells are adjacent
  const isAdjacent =
    (r1 === r2 && Math.abs(c1 - c2) === 1) ||
    (c1 === c2 && Math.abs(r1 - r2) === 1);

  if (!isAdjacent) {
    Screen.setMessage("Invalid swap: cells must be adjacent!");
    Screen.render();
    return;
  }

  const temp = this.grid[r1][c1];
  this.grid[r1][c1] = this.grid[r2][c2];
  this.grid[r2][c2] = temp;

  let cascade = true;
  while (cascade) {
    const result = Bejeweled.checkForMatches(this.grid);
    cascade = !!result;
    if (cascade) {
      this.score += result.cascadeCount; // increment score
    }
  }

  this.updateScreenGrid();
}

  static allowedFruits = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  static getRandomFruit() {
    const fruits = Bejeweled.allowedFruits;
    const index = Math.floor(Math.random() * fruits.length);
    return fruits[index];
  }

  static checkForMatches(grid) {
    if (!grid || !grid.length) return false;

    let cascadeCount = 0;
    const rows = grid.length;
    const cols = grid[0].length;
    const toRemove = Array.from({ length: rows }, () => Array(cols).fill(false));

    // Horizontal
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols - 2; c++) {
        if (grid[r][c] && grid[r][c] === grid[r][c + 1] && grid[r][c] === grid[r][c + 2]) {
          toRemove[r][c] = toRemove[r][c + 1] = toRemove[r][c + 2] = true;
        }
      }
    }

    // Vertical
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows - 2; r++) {
        if (grid[r][c] && grid[r][c] === grid[r + 1][c] && grid[r][c] === grid[r + 2][c]) {
          toRemove[r][c] = toRemove[r + 1][c] = toRemove[r + 2][c] = true;
        }
      }
    }

    let hasMatches = false;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (toRemove[r][c]) {
          cascadeCount++;
          grid[r][c] = Bejeweled.getRandomFruit();
          hasMatches = true;
        }
      }
    }

    return hasMatches ? { cascadeCount } : false;
  }
}

module.exports = Bejeweled;


