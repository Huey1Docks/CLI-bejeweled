const Bejeweled = require("./bejeweled");
const Screen = require("./screen");

class Cursor {

  constructor(numRows, numCols, grid) {
    this.numRows = numRows;
    this.numCols = numCols;
    this.grid = grid;


    this.row = 0;
    this.col = 0;

    this.gridColor = 'black';
    this.cursorColor = 'yellow';
    this.swapColor = 'blue'

    this.selectedPosition = null; //first selected cell

  }

  resetBackgroundColor() {
    const [selRow, selCol] = this.selectedPosition || [];
    if (this.selectedPosition && selRow === this.row && selCol === this.col) {
      Screen.setBackgroundColor(this.row, this.col, this.swapColor);
    } else {
      Screen.setBackgroundColor(this.row, this.col, this.gridColor);
    }
  }

  setBackgroundColor() {
    if (this.selectedPosition && this.selectedPosition[0] === this.row && this.selectedPosition[1] === this.col) {
      Screen.setBackgroundColor(this.row, this.col, this.swapColor);
    } else {
      Screen.setBackgroundColor(this.row, this.col, this.cursorColor);
    }
  }

  up() {
    if(this.row > 0 ) this.row--;
  }

  down() {
    if(this.row < this.numRows -1 ) this.row++;
  }

  left() {
    if(this.col > 0) this.col--;
  }

  right() {
    if(this.col < this.numCols - 1) this.col++;
  }

  enter() {
    if (!this.selectedPosition) {
      this.selectedPosition = [this.row, this.col];
    } else {
      // The second enter triggers a swap, but we leave the actual swap to Bejeweled
      const secondPosition = [this.row, this.col];
      // Emit an event or call a Bejeweled method here
      if (this.onSwap) {
        this.onSwap(this.selectedPosition, secondPosition);
      }
      this.selectedPosition = null; // reset after selection
    }
  }
}


module.exports = Cursor;
