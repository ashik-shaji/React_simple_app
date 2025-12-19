import React from 'react';
import type { CellState } from '../hooks/useSudokuGame';
import './SudokuGrid.css';

interface SudokuGridProps {
    grid: CellState[][];
    onCellClick: (row: number, col: number) => void;
    isPaused: boolean;
}

export const SudokuGrid: React.FC<SudokuGridProps> = ({ grid, onCellClick, isPaused }) => {
    // Render the grid using nested loops for generating cells
    const renderGrid = () => {
        const boxes: React.ReactNode[] = [];

        // Outer loops for 3x3 box structure
        for (let boxRow = 0; boxRow < 3; boxRow++) {
            for (let boxCol = 0; boxCol < 3; boxCol++) {
                const cells: React.ReactNode[] = [];

                // Inner loops for cells within each box
                for (let cellRow = 0; cellRow < 3; cellRow++) {
                    for (let cellCol = 0; cellCol < 3; cellCol++) {
                        const row = boxRow * 3 + cellRow;
                        const col = boxCol * 3 + cellCol;
                        const cell = grid[row][col];

                        // Build cell class names based on multiple conditions
                        let cellClassName = 'sudoku-cell';

                        if (cell.isSelected) {
                            cellClassName += ' selected';
                        }

                        if (cell.isHighlighted && !cell.isSelected) {
                            cellClassName += ' highlighted';
                        }

                        if (cell.isOriginal) {
                            cellClassName += ' original';
                        }

                        if (cell.hasConflict) {
                            cellClassName += ' conflict';
                        }

                        if (cell.value !== null) {
                            cellClassName += ' filled';
                        }

                        // Render notes if no value
                        let content: React.ReactNode;

                        if (isPaused) {
                            content = null;
                        } else if (cell.value !== null) {
                            content = <span className="cell-value">{cell.value}</span>;
                        } else if (cell.notes.size > 0) {
                            // Nested loop to render notes in a 3x3 mini-grid
                            const noteElements: React.ReactNode[] = [];

                            for (let noteRow = 0; noteRow < 3; noteRow++) {
                                for (let noteCol = 0; noteCol < 3; noteCol++) {
                                    const noteNum = noteRow * 3 + noteCol + 1;
                                    const hasNote = cell.notes.has(noteNum);

                                    noteElements.push(
                                        <span
                                            key={noteNum}
                                            className={`note ${hasNote ? 'visible' : ''}`}
                                        >
                                            {hasNote ? noteNum : ''}
                                        </span>
                                    );
                                }
                            }

                            content = <div className="notes-grid">{noteElements}</div>;
                        }

                        cells.push(
                            <div
                                key={`${row}-${col}`}
                                className={cellClassName}
                                onClick={() => onCellClick(row, col)}
                                data-row={row}
                                data-col={col}
                            >
                                {content}
                            </div>
                        );
                    }
                }

                boxes.push(
                    <div key={`box-${boxRow}-${boxCol}`} className="sudoku-box">
                        {cells}
                    </div>
                );
            }
        }

        return boxes;
    };

    return (
        <div className={`sudoku-grid ${isPaused ? 'paused' : ''}`}>
            {renderGrid()}
            {isPaused && (
                <div className="pause-overlay">
                    <span>PAUSED</span>
                </div>
            )}
        </div>
    );
};

export default SudokuGrid;
