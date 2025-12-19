import React from 'react';
import './NumberPad.css';

interface NumberPadProps {
  onNumberClick: (num: number) => void;
  onClear: () => void;
  onUndo: () => void;
  onHint: () => void;
  onToggleNotes: () => void;
  noteMode: boolean;
  selectedCellValue: number | null;
  numberCounts: Map<number, number>;
}

export const NumberPad: React.FC<NumberPadProps> = ({
  onNumberClick,
  onClear,
  onUndo,
  onHint,
  onToggleNotes,
  noteMode,
  selectedCellValue,
  numberCounts
}) => {
  // Generate number buttons using a loop with conditional classes
  const renderNumberButtons = () => {
    const buttons: React.ReactNode[] = [];

    for (let num = 1; num <= 9; num++) {
      const count = numberCounts.get(num) || 0;
      const isComplete = count >= 9;
      const isSelected = selectedCellValue === num;

      let buttonClass = 'number-button';

      if (isComplete) {
        buttonClass += ' complete';
      }

      if (isSelected) {
        buttonClass += ' selected';
      }

      buttons.push(
        <button
          key={num}
          className={buttonClass}
          onClick={() => onNumberClick(num)}
          disabled={isComplete}
        >
          <span className="number">{num}</span>
          <span className="count">{9 - count}</span>
        </button>
      );
    }

    return buttons;
  };

  return (
    <div className="number-pad">
      <div className="numbers-row">
        {renderNumberButtons()}
      </div>

      <div className="actions-row">
        <button
          className={`action-button ${noteMode ? 'active' : ''}`}
          onClick={onToggleNotes}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <span>Notes {noteMode ? 'ON' : 'OFF'}</span>
        </button>

        <button className="action-button" onClick={onClear}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
            <line x1="18" y1="9" x2="12" y2="15" />
            <line x1="12" y1="9" x2="18" y2="15" />
          </svg>
          <span>Clear</span>
        </button>

        <button className="action-button" onClick={onUndo}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 7v6h6" />
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
          </svg>
          <span>Undo</span>
        </button>

        <button className="action-button hint" onClick={onHint}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Hint</span>
        </button>
      </div>
    </div>
  );
};

export default NumberPad;
