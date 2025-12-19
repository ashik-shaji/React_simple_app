import { useState, useCallback, useEffect } from 'react';
import type { SudokuGrid, Difficulty } from '../utils/sudokuGenerator';
import {
    generatePuzzle,
    findConflicts,
    isPuzzleSolved,
    getValidNumbers,
    getHintForCell,
    solveSudoku
} from '../utils/sudokuGenerator';

export interface CellState {
    value: number | null;
    isOriginal: boolean;
    notes: Set<number>;
    isSelected: boolean;
    isHighlighted: boolean;
    hasConflict: boolean;
}

export interface GameState {
    grid: CellState[][];
    solution: SudokuGrid;
    selectedCell: { row: number; col: number } | null;
    difficulty: Difficulty;
    moveHistory: Array<{
        row: number;
        col: number;
        previousValue: number | null;
        previousNotes: Set<number>;
        newValue: number | null;
        newNotes: Set<number>;
    }>;
    hintsUsed: number;
    startTime: number;
    elapsedTime: number;
    isComplete: boolean;
    isPaused: boolean;
    noteMode: boolean;
}

export function useSudokuGame() {
    const [gameState, setGameState] = useState<GameState | null>(null);

    // Initialize a new game
    const startNewGame = useCallback((difficulty: Difficulty) => {
        const { puzzle, solution } = generatePuzzle(difficulty);

        // Create cell state grid with nested loops
        const grid: CellState[][] = [];
        for (let row = 0; row < 9; row++) {
            grid[row] = [];
            for (let col = 0; col < 9; col++) {
                grid[row][col] = {
                    value: puzzle[row][col],
                    isOriginal: puzzle[row][col] !== null,
                    notes: new Set(),
                    isSelected: false,
                    isHighlighted: false,
                    hasConflict: false
                };
            }
        }

        setGameState({
            grid,
            solution,
            selectedCell: null,
            difficulty,
            moveHistory: [],
            hintsUsed: 0,
            startTime: Date.now(),
            elapsedTime: 0,
            isComplete: false,
            isPaused: false,
            noteMode: false
        });
    }, []);

    // Select a cell
    const selectCell = useCallback((row: number, col: number) => {
        if (!gameState || gameState.isComplete || gameState.isPaused) return;

        setGameState(prev => {
            if (!prev) return null;

            const newGrid: CellState[][] = [];
            const selectedValue = prev.grid[row][col].value;

            // Update grid with selection and highlighting using nested loops
            for (let r = 0; r < 9; r++) {
                newGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    const cell = prev.grid[r][c];
                    let isHighlighted = false;

                    // Highlight same row
                    if (r === row) {
                        isHighlighted = true;
                    }

                    // Highlight same column
                    if (c === col) {
                        isHighlighted = true;
                    }

                    // Highlight same 3x3 box
                    const boxStartRow = Math.floor(row / 3) * 3;
                    const boxStartCol = Math.floor(col / 3) * 3;

                    if (r >= boxStartRow && r < boxStartRow + 3) {
                        if (c >= boxStartCol && c < boxStartCol + 3) {
                            isHighlighted = true;
                        }
                    }

                    // Highlight cells with same value
                    if (selectedValue !== null && cell.value === selectedValue) {
                        isHighlighted = true;
                    }

                    newGrid[r][c] = {
                        ...cell,
                        isSelected: r === row && c === col,
                        isHighlighted
                    };
                }
            }

            return {
                ...prev,
                grid: newGrid,
                selectedCell: { row, col }
            };
        });
    }, [gameState]);

    // Enter a number in the selected cell
    const enterNumber = useCallback((num: number) => {
        if (!gameState || !gameState.selectedCell || gameState.isComplete || gameState.isPaused) return;

        const { row, col } = gameState.selectedCell;

        // Can't modify original cells
        if (gameState.grid[row][col].isOriginal) return;

        setGameState(prev => {
            if (!prev || !prev.selectedCell) return prev;

            const newGrid: CellState[][] = [];

            // Clone grid with nested loops
            for (let r = 0; r < 9; r++) {
                newGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    newGrid[r][c] = {
                        ...prev.grid[r][c],
                        notes: new Set(prev.grid[r][c].notes)
                    };
                }
            }

            const cell = newGrid[row][col];
            const previousValue = cell.value;
            const previousNotes = new Set(cell.notes);

            if (prev.noteMode) {
                // Toggle note
                if (cell.notes.has(num)) {
                    cell.notes.delete(num);
                } else {
                    cell.notes.add(num);
                }
                cell.value = null;
            } else {
                // Set value (toggle off if same number)
                cell.value = cell.value === num ? null : num;
                cell.notes.clear();

                // Auto-remove notes from related cells
                if (cell.value !== null) {
                    // Remove from same row
                    for (let c = 0; c < 9; c++) {
                        if (c !== col) {
                            newGrid[row][c].notes.delete(num);
                        }
                    }

                    // Remove from same column
                    for (let r = 0; r < 9; r++) {
                        if (r !== row) {
                            newGrid[r][col].notes.delete(num);
                        }
                    }

                    // Remove from same box
                    const boxStartRow = Math.floor(row / 3) * 3;
                    const boxStartCol = Math.floor(col / 3) * 3;

                    for (let r = boxStartRow; r < boxStartRow + 3; r++) {
                        for (let c = boxStartCol; c < boxStartCol + 3; c++) {
                            if (r !== row || c !== col) {
                                newGrid[r][c].notes.delete(num);
                            }
                        }
                    }
                }
            }

            // Check for conflicts with nested loops
            const valueGrid: SudokuGrid = [];
            for (let r = 0; r < 9; r++) {
                valueGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    valueGrid[r][c] = newGrid[r][c].value;
                }
            }

            const conflicts = findConflicts(valueGrid);

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    newGrid[r][c].hasConflict = conflicts[r][c];
                }
            }

            // Check if puzzle is complete
            const isComplete = isPuzzleSolved(valueGrid);

            // Add to history
            const newHistory = [
                ...prev.moveHistory,
                {
                    row,
                    col,
                    previousValue,
                    previousNotes,
                    newValue: cell.value,
                    newNotes: new Set(cell.notes)
                }
            ];

            return {
                ...prev,
                grid: newGrid,
                moveHistory: newHistory,
                isComplete
            };
        });
    }, [gameState]);

    // Clear the selected cell
    const clearCell = useCallback(() => {
        if (!gameState || !gameState.selectedCell || gameState.isComplete || gameState.isPaused) return;

        const { row, col } = gameState.selectedCell;

        if (gameState.grid[row][col].isOriginal) return;

        setGameState(prev => {
            if (!prev || !prev.selectedCell) return prev;

            const newGrid: CellState[][] = [];

            for (let r = 0; r < 9; r++) {
                newGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    if (r === row && c === col) {
                        newGrid[r][c] = {
                            ...prev.grid[r][c],
                            value: null,
                            notes: new Set(),
                            hasConflict: false
                        };
                    } else {
                        newGrid[r][c] = { ...prev.grid[r][c] };
                    }
                }
            }

            // Recalculate conflicts
            const valueGrid: SudokuGrid = [];
            for (let r = 0; r < 9; r++) {
                valueGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    valueGrid[r][c] = newGrid[r][c].value;
                }
            }

            const conflicts = findConflicts(valueGrid);

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    newGrid[r][c].hasConflict = conflicts[r][c];
                }
            }

            return {
                ...prev,
                grid: newGrid
            };
        });
    }, [gameState]);

    // Undo last move
    const undo = useCallback(() => {
        if (!gameState || gameState.moveHistory.length === 0 || gameState.isComplete) return;

        setGameState(prev => {
            if (!prev || prev.moveHistory.length === 0) return prev;

            const newHistory = [...prev.moveHistory];
            const lastMove = newHistory.pop()!;

            const newGrid: CellState[][] = [];

            for (let r = 0; r < 9; r++) {
                newGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    if (r === lastMove.row && c === lastMove.col) {
                        newGrid[r][c] = {
                            ...prev.grid[r][c],
                            value: lastMove.previousValue,
                            notes: new Set(lastMove.previousNotes)
                        };
                    } else {
                        newGrid[r][c] = { ...prev.grid[r][c], notes: new Set(prev.grid[r][c].notes) };
                    }
                }
            }

            // Recalculate conflicts
            const valueGrid: SudokuGrid = [];
            for (let r = 0; r < 9; r++) {
                valueGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    valueGrid[r][c] = newGrid[r][c].value;
                }
            }

            const conflicts = findConflicts(valueGrid);

            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    newGrid[r][c].hasConflict = conflicts[r][c];
                }
            }

            return {
                ...prev,
                grid: newGrid,
                moveHistory: newHistory
            };
        });
    }, [gameState]);

    // Get a hint
    const getHint = useCallback(() => {
        if (!gameState || !gameState.selectedCell || gameState.isComplete || gameState.isPaused) {
            return null;
        }

        const { row, col } = gameState.selectedCell;

        const valueGrid: SudokuGrid = [];
        for (let r = 0; r < 9; r++) {
            valueGrid[r] = [];
            for (let c = 0; c < 9; c++) {
                valueGrid[r][c] = gameState.grid[r][c].value;
            }
        }

        const hint = getHintForCell(valueGrid, gameState.solution, row, col);

        if (hint) {
            setGameState(prev => prev ? { ...prev, hintsUsed: prev.hintsUsed + 1 } : null);
        }

        return hint;
    }, [gameState]);

    // Auto-fill notes for all empty cells
    const autoFillNotes = useCallback(() => {
        if (!gameState || gameState.isComplete || gameState.isPaused) return;

        setGameState(prev => {
            if (!prev) return null;

            const valueGrid: SudokuGrid = [];
            for (let r = 0; r < 9; r++) {
                valueGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    valueGrid[r][c] = prev.grid[r][c].value;
                }
            }

            const newGrid: CellState[][] = [];

            for (let row = 0; row < 9; row++) {
                newGrid[row] = [];
                for (let col = 0; col < 9; col++) {
                    const cell = prev.grid[row][col];

                    if (cell.value === null && !cell.isOriginal) {
                        const validNumbers = getValidNumbers(valueGrid, row, col);
                        newGrid[row][col] = {
                            ...cell,
                            notes: new Set(validNumbers)
                        };
                    } else {
                        newGrid[row][col] = { ...cell };
                    }
                }
            }

            return {
                ...prev,
                grid: newGrid
            };
        });
    }, [gameState]);

    // Clear all notes
    const clearAllNotes = useCallback(() => {
        if (!gameState || gameState.isComplete || gameState.isPaused) return;

        setGameState(prev => {
            if (!prev) return null;

            const newGrid: CellState[][] = [];

            for (let row = 0; row < 9; row++) {
                newGrid[row] = [];
                for (let col = 0; col < 9; col++) {
                    newGrid[row][col] = {
                        ...prev.grid[row][col],
                        notes: new Set()
                    };
                }
            }

            return {
                ...prev,
                grid: newGrid
            };
        });
    }, [gameState]);

    // Solve the puzzle
    const solvePuzzle = useCallback(() => {
        if (!gameState || gameState.isComplete) return;

        setGameState(prev => {
            if (!prev) return null;

            const valueGrid: SudokuGrid = [];
            for (let r = 0; r < 9; r++) {
                valueGrid[r] = [];
                for (let c = 0; c < 9; c++) {
                    valueGrid[r][c] = prev.grid[r][c].isOriginal ? prev.grid[r][c].value : null;
                }
            }

            solveSudoku(valueGrid);

            const newGrid: CellState[][] = [];

            for (let row = 0; row < 9; row++) {
                newGrid[row] = [];
                for (let col = 0; col < 9; col++) {
                    newGrid[row][col] = {
                        ...prev.grid[row][col],
                        value: valueGrid[row][col],
                        notes: new Set(),
                        hasConflict: false
                    };
                }
            }

            return {
                ...prev,
                grid: newGrid,
                isComplete: true
            };
        });
    }, [gameState]);

    // Toggle note mode
    const toggleNoteMode = useCallback(() => {
        setGameState(prev => prev ? { ...prev, noteMode: !prev.noteMode } : null);
    }, []);

    // Toggle pause
    const togglePause = useCallback(() => {
        setGameState(prev => prev ? { ...prev, isPaused: !prev.isPaused } : null);
    }, []);

    // Timer effect
    useEffect(() => {
        if (!gameState || gameState.isComplete || gameState.isPaused) return;

        const interval = setInterval(() => {
            setGameState(prev => {
                if (!prev || prev.isComplete || prev.isPaused) return prev;
                return {
                    ...prev,
                    elapsedTime: Math.floor((Date.now() - prev.startTime) / 1000)
                };
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [gameState?.isComplete, gameState?.isPaused, gameState?.startTime]);

    // Keyboard controls
    useEffect(() => {
        if (!gameState) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (gameState.isComplete || gameState.isPaused) return;

            // Number keys
            if (e.key >= '1' && e.key <= '9') {
                enterNumber(parseInt(e.key));
                return;
            }

            // Arrow keys for navigation
            if (gameState.selectedCell) {
                const { row, col } = gameState.selectedCell;
                let newRow = row;
                let newCol = col;

                if (e.key === 'ArrowUp') {
                    newRow = row > 0 ? row - 1 : 8;
                } else if (e.key === 'ArrowDown') {
                    newRow = row < 8 ? row + 1 : 0;
                } else if (e.key === 'ArrowLeft') {
                    newCol = col > 0 ? col - 1 : 8;
                } else if (e.key === 'ArrowRight') {
                    newCol = col < 8 ? col + 1 : 0;
                }

                if (newRow !== row || newCol !== col) {
                    selectCell(newRow, newCol);
                    e.preventDefault();
                }
            }

            // Delete/Backspace to clear
            if (e.key === 'Delete' || e.key === 'Backspace') {
                clearCell();
            }

            // N for note mode
            if (e.key === 'n' || e.key === 'N') {
                toggleNoteMode();
            }

            // Z for undo
            if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
                undo();
                e.preventDefault();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState, enterNumber, selectCell, clearCell, toggleNoteMode, undo]);

    return {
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
    };
}
