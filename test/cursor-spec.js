const { expect } = require('chai');
const Cursor = require('../class/cursor.js');

describe('Cursor', function() {

  let cursor;

  beforeEach(function() {
    cursor = new Cursor(3, 3);
  });

  it('initializes at the top-left corner', function() {
    expect(cursor.row).to.equal(0);
    expect(cursor.col).to.equal(0);
    expect(cursor.selectedPosition).to.be.null;
  });

  it('moves down correctly', function() {
    cursor.down();
    expect([cursor.row, cursor.col]).to.deep.equal([1, 0]);

    cursor.down();
    expect([cursor.row, cursor.col]).to.deep.equal([2, 0]);

    cursor.down(); // should not go beyond the bottom
    expect([cursor.row, cursor.col]).to.deep.equal([2, 0]);
  });

  it('moves up correctly', function() {
    cursor.row = 2; // start at bottom
    cursor.up();
    expect([cursor.row, cursor.col]).to.deep.equal([1, 0]);

    cursor.up();
    expect([cursor.row, cursor.col]).to.deep.equal([0, 0]);

    cursor.up(); // should not go beyond top
    expect([cursor.row, cursor.col]).to.deep.equal([0, 0]);
  });

  it('moves right correctly', function() {
    cursor.right();
    expect([cursor.row, cursor.col]).to.deep.equal([0, 1]);

    cursor.right();
    expect([cursor.row, cursor.col]).to.deep.equal([0, 2]);

    cursor.right(); // should not go beyond right edge
    expect([cursor.row, cursor.col]).to.deep.equal([0, 2]);
  });

  it('moves left correctly', function() {
    cursor.col = 2; // start at right
    cursor.left();
    expect([cursor.row, cursor.col]).to.deep.equal([0, 1]);

    cursor.left();
    expect([cursor.row, cursor.col]).to.deep.equal([0, 0]);

    cursor.left(); // should not go beyond left edge
    expect([cursor.row, cursor.col]).to.deep.equal([0, 0]);
  });

  it('selects first cell correctly', function() {
    cursor.enter();
    expect(cursor.selectedPosition).to.deep.equal([cursor.row, cursor.col]);
  });

  it('resets selection after second enter', function(done) {
    let swapCalled = false;

    // mock onSwap callback
    cursor.onSwap = (pos1, pos2) => {
      swapCalled = true;
      expect(pos1).to.deep.equal([0, 0]);
      expect(pos2).to.deep.equal([0, 1]);
    };

    cursor.enter();      // first selection
    cursor.col = 1;
    cursor.enter();      // second selection triggers onSwap

    expect(swapCalled).to.be.true;
    expect(cursor.selectedPosition).to.be.null;

    done();
  });

});


