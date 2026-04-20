import React from 'react';

export default function SudokuGrid({ board, initialBoard, currentCell, conflictCell, onCellChange }) {
  if (!board || board.length !== 9) return null;

  const handleInputChange = (r, c, e) => {
    let val = e.target.value;
    // Allow only single digits 1-9 or empty
    if (val === '') {
      onCellChange(r, c, 0);
      return;
    }
    val = parseInt(val.slice(-1)); // Take last typed char
    if (val >= 1 && val <= 9) {
      onCellChange(r, c, val);
    }
  };

  return (
    <div className="sudoku-grid">
      {board.map((row, r) => (
        <div key={`row-${r}`} className="sudoku-row" style={{ display: 'contents' }}>
          {row.map((val, c) => {
            const isInitial = initialBoard && initialBoard[r] && initialBoard[r][c] !== 0;
            const isActive = currentCell?.r === r && currentCell?.c === c;
            const isConflict = conflictCell?.r === r && conflictCell?.c === c;
            
            let className = 'sudoku-cell';
            if (isInitial) className += ' fixed';
            else if (isActive) className += ' active';
            else if (isConflict) className += ' conflict';
            else if (val !== 0) className += ' confirmed';

            return (
              <div key={`cell-${r}-${c}`} className={className}>
                {isInitial ? (
                  val
                ) : (
                  <input
                    type="text"
                    value={val === 0 ? '' : val}
                    onChange={(e) => handleInputChange(r, c, e)}
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'transparent',
                      border: 'none',
                      color: 'inherit',
                      textAlign: 'center',
                      fontSize: 'inherit',
                      fontWeight: 'inherit',
                      outline: 'none',
                      cursor: 'text'
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
