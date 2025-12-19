import React, { useState, useCallback } from 'react';
import { SudokuGrid } from '../components/SudokuGrid';
import { NumberPad } from '../components/NumberPad';
import { GameHeader } from '../components/GameHeader';
import { useSudokuGame } from '../hooks/useSudokuGame';
import type { Difficulty } from '../utils/sudokuGenerator';
import './SudokuGame.css';

export const SudokuGame: React.FC = () => {
    const {
        gameState,
        startNewGame,
        selectCell,
        enterNumber,
        clearCell,
        undo,
        getHint,
        autoFillNotes,
        clearAllNotes,
        solvePuzzle,
        toggleNoteMode,
        togglePause
    } = useSudokuGame();

    const [hintMessage, setHintMessage] = useState<string | null>(null);

    // Calculate number counts using nested loops
    const getNumberCounts = useCallback(() => {
        const counts = new Map<number, number>();

        // Initialize counts
        for (let num = 1; num <= 9; num++) {
            counts.set(num, 0);
        }

        if (!gameState) {
            return counts;
        }

        // Count occurrences using nested loops
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const value = gameState.grid[row][col].value;
                if (value !== null) {
                    const currentCount = counts.get(value) || 0;
                    counts.set(value, currentCount + 1);
                }
            }
        }

        return counts;
    }, [gameState]);

    // Get selected cell value
    const getSelectedCellValue = useCallback(() => {
        if (!gameState || !gameState.selectedCell) {
            return null;
        }

        const { row, col } = gameState.selectedCell;
        return gameState.grid[row][col].value;
    }, [gameState]);

    // Handle hint with message display
    const handleHint = useCallback(() => {
        const hint = getHint();

        if (hint) {
            setHintMessage(hint.message);

            // Auto-clear message after delay
            setTimeout(() => {
                setHintMessage(null);
            }, 5000);
        } else {
            setHintMessage('Select an empty cell to get a hint.');
            setTimeout(() => {
                setHintMessage(null);
            }, 3000);
        }
    }, [getHint]);

    // Handle new game
    const handleNewGame = useCallback((difficulty: Difficulty) => {
        setHintMessage(null);
        startNewGame(difficulty);
    }, [startNewGame]);

    // Render empty state if no game started
    if (!gameState) {
        return (
            <div className="sudoku-game">
                <GameHeader
                    difficulty={null}
                    elapsedTime={0}
                    hintsUsed={0}
                    isPaused={false}
                    isComplete={false}
                    onNewGame={handleNewGame}
                    onPause={() => { }}
                    onAutoNotes={() => { }}
                    onClearNotes={() => { }}
                    onSolve={() => { }}
                />

                <div className="welcome-screen">
                    <div className="welcome-content">
                        <h2>Welcome to Sudoku! 🧩</h2>
                        <p>Select a difficulty level above to start a new game.</p>

                        <div className="rules-section">
                            <h3>How to Play</h3>
                            <ul>
                                <li>Fill the grid so every row contains digits 1-9</li>
                                <li>Every column must contain digits 1-9</li>
                                <li>Every 3×3 box must contain digits 1-9</li>
                                <li>No number can repeat in any row, column, or box</li>
                            </ul>
                        </div>

                        <div className="controls-section">
                            <h3>Controls</h3>
                            <ul>
                                <li><kbd>1-9</kbd> - Enter a number</li>
                                <li><kbd>Arrow Keys</kbd> - Navigate cells</li>
                                <li><kbd>Delete/Backspace</kbd> - Clear a cell</li>
                                <li><kbd>N</kbd> - Toggle note mode</li>
                                <li><kbd>Ctrl+Z</kbd> - Undo last move</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="sudoku-game">
            <GameHeader
                difficulty={gameState.difficulty}
                elapsedTime={gameState.elapsedTime}
                hintsUsed={gameState.hintsUsed}
                isPaused={gameState.isPaused}
                isComplete={gameState.isComplete}
                onNewGame={handleNewGame}
                onPause={togglePause}
                onAutoNotes={autoFillNotes}
                onClearNotes={clearAllNotes}
                onSolve={solvePuzzle}
            />

            {hintMessage && (
                <div className="hint-message">
                    <span className="hint-icon">💡</span>
                    {hintMessage}
                </div>
            )}

            <div className="game-content">
                <SudokuGrid
                    grid={gameState.grid}
                    onCellClick={selectCell}
                    isPaused={gameState.isPaused}
                />

                <NumberPad
                    onNumberClick={enterNumber}
                    onClear={clearCell}
                    onUndo={undo}
                    onHint={handleHint}
                    onToggleNotes={toggleNoteMode}
                    noteMode={gameState.noteMode}
                    selectedCellValue={getSelectedCellValue()}
                    numberCounts={getNumberCounts()}
                />
            </div>
        </div>
    );
};

export default SudokuGame;
