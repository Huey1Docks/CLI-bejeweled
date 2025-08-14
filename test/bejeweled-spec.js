const { expect } = require('chai');
const Bejeweled = require("../class/bejeweled.js");

describe('Bejeweled', function() {
  const allowedFruits = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  it('should have a new board initialized', function() {
    const board = new Bejeweled();
    expect(board.grid).to.be.an('array').with.lengthOf(8);
  });

  it('should have a fruit in each cell when initialized', function() {
    const board = new Bejeweled();
    board.grid.forEach(row => {
      row.forEach(col => {
        expect(allowedFruits).to.include(col);
      });
    });
  });

  context('check for combos after valid swap', function() {
    it('should return true for horizontal combos after swap', function() {
      const board = new Bejeweled(4,2);
      board.grid = [
        ['A','A','B','A'],
        ['B','C','D','F']
      ];
      
      // swap 2nd and 3rd
      const temp = board.grid[0][2];
      board.grid[0][2] = board.grid[0][3];
      board.grid[0][3] = temp;

      const result = Bejeweled.checkForMatches(board.grid);
      expect(result.cascadeCount).to.be.greaterThan(0);
    });

    it('should return true for vertical combos after swap', function() {
      const board = new Bejeweled(2,4);
      board.grid = [
        ['A','A'],
        ['B','A'],
        ['A','C'],
        ['A','F']
      ];

      // swap 2nd row
      const temp = board.grid[1][0];
      board.grid[1][0] = board.grid[1][1];
      board.grid[1][1] = temp;

      const result = Bejeweled.checkForMatches(board.grid);
      expect(result.cascadeCount).to.be.greaterThan(0);
    });
  });

  context('valid combos', function() {
    it('should return true for swaps that set up combos horizontally', function() {
      const board = new Bejeweled(4,5);
      board.grid = [
        ['A','A','B','A','E'],
        ['C','C','D','F','B'],
        ['D','A','A','B','C'],
        ['B','D','D','A','E']
      ];

      // swap 3rd and 4th row first column
      const temp = board.grid[2][0];
      board.grid[2][0] = board.grid[3][0];
      board.grid[3][0] = temp;

      const result = Bejeweled.checkForMatches(board.grid);
      expect(result.cascadeCount).to.be.greaterThan(1);
    });

    it('should return true for swaps that set up combos vertically', function() {
      const board = new Bejeweled(1,8);
      board.grid = [
        ['A'],
        ['C'],
        ['C'],
        ['C'],
        ['A'],
        ['C'],
        ['A'],
        ['A']
      ];

      const temp = board.grid[4][0];
      board.grid[4][0] = board.grid[5][0];
      board.grid[5][0] = temp;

      const result = Bejeweled.checkForMatches(board.grid);
      expect(result.cascadeCount).to.be.greaterThan(1);
    });
  });

  context('Invalid_Moves', function() {
    it('should return false when there are no matches', function() {
      const board = new Bejeweled(4,2);
      board.grid = [
        ['A','B','C','D'],
        ['A','B','C','F']
      ];

      const result = Bejeweled.checkForMatches(board.grid);
      expect(result).to.be.false;
    });
  });
});

