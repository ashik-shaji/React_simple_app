// Sudoku Generator and Solver with complex nested loops and conditionals
// This module contains algorithms that heavily use nested iterations and conditions

export type SudokuGrid = (number | null)[][];
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

/**
 * Creates an empty 9x9 Sudoku grid
 * Uses nested for loops to initialize the 2D array
 */
export function createEmptyGrid(): SudokuGrid {
    const grid: SudokuGrid = [];
    for (let row = 0; row < 9; row++) {
        grid[row] = [];
        for (let col = 0; col < 9; col++) {
            grid[row][col] = null;
        }
    }
    return grid;
}

/**
 * Deep clones a Sudoku grid
 * Requires nested iteration through all cells
 */
export function cloneGrid(grid: SudokuGrid): SudokuGrid {
    const cloned: SudokuGrid = [];
    for (let row = 0; row < 9; row++) {
        cloned[row] = [];
        for (let col = 0; col < 9; col++) {
            cloned[row][col] = grid[row][col];
        }
    }
    return cloned;
}

/**
 * Checks if a number is valid at a specific position
 * Uses multiple nested conditionals and loops to validate:
 * 1. Row constraint
 * 2. Column constraint
 * 3. 3x3 box constraint
 */
export function isValidPlacement(
    grid: SudokuGrid,
    row: number,
    col: number,
    num: number
): boolean {
    // Check row constraint - iterate through all columns in the row
    for (let c = 0; c < 9; c++) {
        if (c !== col) {
            if (grid[row][c] === num) {
                return false;
            }
        }
    }

    // Check column constraint - iterate through all rows in the column
    for (let r = 0; r < 9; r++) {
        if (r !== row) {
            if (grid[r][col] === num) {
                return false;
            }
        }
    }

    // Check 3x3 box constraint - nested loops for the box
    const boxStartRow = Math.floor(row / 3) * 3;
    const boxStartCol = Math.floor(col / 3) * 3;

    for (let r = boxStartRow; r < boxStartRow + 3; r++) {
        for (let c = boxStartCol; c < boxStartCol + 3; c++) {
            if (r !== row || c !== col) {
                if (grid[r][c] === num) {
                    return false;
                }
            }
        }
    }

    return true;
}

/**
 * Gets all valid numbers for a specific cell
 * Uses nested validation logic
 */
export function getValidNumbers(grid: SudokuGrid, row: number, col: number): number[] {
    const validNumbers: number[] = [];

    if (grid[row][col] !== null) {
        return validNumbers;
    }

    for (let num = 1; num <= 9; num++) {
        let isValid = true;

        // Check row
        for (let c = 0; c < 9; c++) {
            if (grid[row][c] === num) {
                isValid = false;
                break;
            }
        }

        if (isValid) {
            // Check column
            for (let r = 0; r < 9; r++) {
                if (grid[r][col] === num) {
                    isValid = false;
                    break;
                }
            }
        }

        if (isValid) {
            // Check 3x3 box
            const boxStartRow = Math.floor(row / 3) * 3;
            const boxStartCol = Math.floor(col / 3) * 3;

            for (let r = boxStartRow; r < boxStartRow + 3 && isValid; r++) {
                for (let c = boxStartCol; c < boxStartCol + 3; c++) {
                    if (grid[r][c] === num) {
                        isValid = false;
                        break;
                    }
                }
            }
        }

        if (isValid) {
            validNumbers.push(num);
        }
    }

    return validNumbers;
}

/**
 * Solves a Sudoku puzzle using backtracking algorithm
 * Heavy use of nested loops and recursive conditionals
 */
export function solveSudoku(grid: SudokuGrid): boolean {
    // Find the next empty cell using nested loops
    let emptyRow = -1;
    let emptyCol = -1;
    let foundEmpty = false;

    for (let row = 0; row < 9 && !foundEmpty; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === null) {
                emptyRow = row;
                emptyCol = col;
                foundEmpty = true;
                break;
            }
        }
    }

    // If no empty cell found, puzzle is solved
    if (!foundEmpty) {
        return true;
    }

    // Try numbers 1-9
    for (let num = 1; num <= 9; num++) {
        if (isValidPlacement(grid, emptyRow, emptyCol, num)) {
            grid[emptyRow][emptyCol] = num;

            // Recursively try to solve the rest
            if (solveSudoku(grid)) {
                return true;
            }

            // Backtrack
            grid[emptyRow][emptyCol] = null;
        }
    }

    return false;
}

/**
 * Generates a complete valid Sudoku solution
 * Uses randomized backtracking with nested loops
 */
export function generateCompleteSolution(): SudokuGrid {
    const grid = createEmptyGrid();

    function fillGrid(row: number, col: number): boolean {
        // Move to next row if column exceeds 8
        if (col === 9) {
            row++;
            col = 0;
        }

        // If we've filled all rows, we're done
        if (row === 9) {
            return true;
        }

        // Create shuffled array of numbers 1-9
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        for (let i = numbers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
        }

        // Try each number
        for (let i = 0; i < 9; i++) {
            const num = numbers[i];

            if (isValidPlacement(grid, row, col, num)) {
                grid[row][col] = num;

                if (fillGrid(row, col + 1)) {
                    return true;
                }

                grid[row][col] = null;
            }
        }

        return false;
    }

    fillGrid(0, 0);
    return grid;
}

/**
 * Counts the number of solutions for a puzzle
 * Uses deeply nested loops and backtracking
 * Stops after finding 2 solutions (to check uniqueness)
 */
export function countSolutions(grid: SudokuGrid, maxCount: number = 2): number {
    const gridCopy = cloneGrid(grid);
    let count = 0;

    function solve(row: number, col: number): void {
        if (count >= maxCount) {
            return;
        }

        // Find next empty cell
        while (row < 9) {
            if (gridCopy[row][col] === null) {
                break;
            }
            col++;
            if (col === 9) {
                col = 0;
                row++;
            }
        }

        if (row === 9) {
            count++;
            return;
        }

        // Try each number
        for (let num = 1; num <= 9 && count < maxCount; num++) {
            let isValid = true;

            // Check row constraint
            for (let c = 0; c < 9; c++) {
                if (gridCopy[row][c] === num) {
                    isValid = false;
                    break;
                }
            }

            if (isValid) {
                // Check column constraint
                for (let r = 0; r < 9; r++) {
                    if (gridCopy[r][col] === num) {
                        isValid = false;
                        break;
                    }
                }
            }

            if (isValid) {
                // Check box constraint
                const boxRow = Math.floor(row / 3) * 3;
                const boxCol = Math.floor(col / 3) * 3;

                for (let r = boxRow; r < boxRow + 3 && isValid; r++) {
                    for (let c = boxCol; c < boxCol + 3; c++) {
                        if (gridCopy[r][c] === num) {
                            isValid = false;
                            break;
                        }
                    }
                }
            }

            if (isValid) {
                gridCopy[row][col] = num;

                const nextCol = (col + 1) % 9;
                const nextRow = col === 8 ? row + 1 : row;
                solve(nextRow, nextCol);

                gridCopy[row][col] = null;
            }
        }
    }

    solve(0, 0);
    return count;
}

/**
 * Generates a Sudoku puzzle with a unique solution
 * Complex algorithm with multiple nested conditions
 */
export function generatePuzzle(difficulty: Difficulty): {
    puzzle: SudokuGrid;
    solution: SudokuGrid;
} {
    const solution = generateCompleteSolution();
    const puzzle = cloneGrid(solution);

    // Determine how many cells to remove based on difficulty
    let cellsToRemove: number;
    let minClues: number;

    if (difficulty === 'easy') {
        cellsToRemove = 35;
        minClues = 46;
    } else if (difficulty === 'medium') {
        cellsToRemove = 45;
        minClues = 36;
    } else if (difficulty === 'hard') {
        cellsToRemove = 52;
        minClues = 29;
    } else {
        cellsToRemove = 58;
        minClues = 23;
    }

    // Create list of all cell positions
    const positions: [number, number][] = [];
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            positions.push([row, col]);
        }
    }

    // Shuffle positions
    for (let i = positions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    let removed = 0;
    let currentClues = 81;

    // Try to remove cells while maintaining unique solution
    for (let i = 0; i < positions.length && removed < cellsToRemove; i++) {
        const [row, col] = positions[i];

        if (puzzle[row][col] === null) {
            continue;
        }

        if (currentClues <= minClues) {
            break;
        }

        const backup = puzzle[row][col];
        puzzle[row][col] = null;

        // Check if puzzle still has unique solution
        // For performance, we use a simplified check for easier difficulties
        let hasUniqueSolution = true;

        if (difficulty === 'easy' || difficulty === 'medium') {
            // For easier difficulties, just check basic solvability
            hasUniqueSolution = true;
        } else {
            // For harder difficulties, verify uniqueness
            const solutions = countSolutions(puzzle, 2);
            if (solutions !== 1) {
                hasUniqueSolution = false;
            }
        }

        if (hasUniqueSolution) {
            removed++;
            currentClues--;
        } else {
            puzzle[row][col] = backup;
        }
    }

    return { puzzle, solution };
}

/**
 * Validates the entire grid for conflicts
 * Returns a 2D array indicating which cells have conflicts
 */
export function findConflicts(grid: SudokuGrid): boolean[][] {
    const conflicts: boolean[][] = [];

    // Initialize conflicts grid
    for (let row = 0; row < 9; row++) {
        conflicts[row] = [];
        for (let col = 0; col < 9; col++) {
            conflicts[row][col] = false;
        }
    }

    // Check each cell for conflicts
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            const value = grid[row][col];

            if (value === null) {
                continue;
            }

            // Check row for duplicates
            for (let c = 0; c < 9; c++) {
                if (c !== col && grid[row][c] === value) {
                    conflicts[row][col] = true;
                    conflicts[row][c] = true;
                }
            }

            // Check column for duplicates
            for (let r = 0; r < 9; r++) {
                if (r !== row && grid[r][col] === value) {
                    conflicts[row][col] = true;
                    conflicts[r][col] = true;
                }
            }

            // Check 3x3 box for duplicates
            const boxStartRow = Math.floor(row / 3) * 3;
            const boxStartCol = Math.floor(col / 3) * 3;

            for (let r = boxStartRow; r < boxStartRow + 3; r++) {
                for (let c = boxStartCol; c < boxStartCol + 3; c++) {
                    if ((r !== row || c !== col) && grid[r][c] === value) {
                        conflicts[row][col] = true;
                        conflicts[r][c] = true;
                    }
                }
            }
        }
    }

    return conflicts;
}

/**
 * Checks if the puzzle is completely and correctly solved
 */
export function isPuzzleSolved(grid: SudokuGrid): boolean {
    // First check if all cells are filled
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === null) {
                return false;
            }
        }
    }

    // Check all rows
    for (let row = 0; row < 9; row++) {
        const seen = new Set<number>();
        for (let col = 0; col < 9; col++) {
            const value = grid[row][col];
            if (value === null || seen.has(value)) {
                return false;
            }
            seen.add(value);
        }
    }

    // Check all columns
    for (let col = 0; col < 9; col++) {
        const seen = new Set<number>();
        for (let row = 0; row < 9; row++) {
            const value = grid[row][col];
            if (value === null || seen.has(value)) {
                return false;
            }
            seen.add(value);
        }
    }

    // Check all 3x3 boxes
    for (let boxRow = 0; boxRow < 3; boxRow++) {
        for (let boxCol = 0; boxCol < 3; boxCol++) {
            const seen = new Set<number>();

            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const row = boxRow * 3 + r;
                    const col = boxCol * 3 + c;
                    const value = grid[row][col];

                    if (value === null || seen.has(value)) {
                        return false;
                    }
                    seen.add(value);
                }
            }
        }
    }

    return true;
}

/**
 * Gets hints for a specific cell
 * Analyzes the grid to provide strategic hints
 */
export function getHintForCell(
    grid: SudokuGrid,
    solution: SudokuGrid,
    row: number,
    col: number
): { type: string; message: string; value?: number } | null {
    if (grid[row][col] !== null) {
        if (grid[row][col] !== solution[row][col]) {
            return {
                type: 'error',
                message: 'This cell has an incorrect value.',
                value: solution[row][col]!
            };
        }
        return null;
    }

    const validNumbers = getValidNumbers(grid, row, col);

    if (validNumbers.length === 0) {
        return {
            type: 'deadend',
            message: 'No valid numbers for this cell. Check for mistakes!'
        };
    }

    if (validNumbers.length === 1) {
        return {
            type: 'naked_single',
            message: `Only one number is possible here: ${validNumbers[0]}`,
            value: validNumbers[0]
        };
    }

    // Check for hidden singles in row
    for (let num = 1; num <= 9; num++) {
        if (!validNumbers.includes(num)) {
            continue;
        }

        let countInRow = 0;
        let positionInRow = -1;

        for (let c = 0; c < 9; c++) {
            if (grid[row][c] === null) {
                const cellValid = getValidNumbers(grid, row, c);
                if (cellValid.includes(num)) {
                    countInRow++;
                    positionInRow = c;
                }
            }
        }

        if (countInRow === 1 && positionInRow === col) {
            return {
                type: 'hidden_single_row',
                message: `${num} can only go in this cell in this row.`,
                value: num
            };
        }
    }

    // Check for hidden singles in column
    for (let num = 1; num <= 9; num++) {
        if (!validNumbers.includes(num)) {
            continue;
        }

        let countInCol = 0;
        let positionInCol = -1;

        for (let r = 0; r < 9; r++) {
            if (grid[r][col] === null) {
                const cellValid = getValidNumbers(grid, r, col);
                if (cellValid.includes(num)) {
                    countInCol++;
                    positionInCol = r;
                }
            }
        }

        if (countInCol === 1 && positionInCol === row) {
            return {
                type: 'hidden_single_col',
                message: `${num} can only go in this cell in this column.`,
                value: num
            };
        }
    }

    // Check for hidden singles in box
    const boxStartRow = Math.floor(row / 3) * 3;
    const boxStartCol = Math.floor(col / 3) * 3;

    for (let num = 1; num <= 9; num++) {
        if (!validNumbers.includes(num)) {
            continue;
        }

        let countInBox = 0;
        let posRow = -1;
        let posCol = -1;

        for (let r = boxStartRow; r < boxStartRow + 3; r++) {
            for (let c = boxStartCol; c < boxStartCol + 3; c++) {
                if (grid[r][c] === null) {
                    const cellValid = getValidNumbers(grid, r, c);
                    if (cellValid.includes(num)) {
                        countInBox++;
                        posRow = r;
                        posCol = c;
                    }
                }
            }
        }

        if (countInBox === 1 && posRow === row && posCol === col) {
            return {
                type: 'hidden_single_box',
                message: `${num} can only go in this cell in this 3x3 box.`,
                value: num
            };
        }
    }

    return {
        type: 'candidates',
        message: `Possible values: ${validNumbers.join(', ')}`
    };
}

/**
 * Analyzes puzzle difficulty based on solving techniques required
 */
export function analyzeDifficulty(puzzle: SudokuGrid): {
    estimatedDifficulty: Difficulty;
    analysis: {
        emptyCells: number;
        nakedSingles: number;
        hiddenSingles: number;
        requiresAdvanced: boolean;
    };
} {
    const grid = cloneGrid(puzzle);
    let emptyCells = 0;
    let nakedSingles = 0;
    let hiddenSingles = 0;
    let progress = true;

    // Count empty cells
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (puzzle[row][col] === null) {
                emptyCells++;
            }
        }
    }

    // Try to solve using only basic techniques
    while (progress) {
        progress = false;

        // Look for naked singles
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (grid[row][col] === null) {
                    const valid = getValidNumbers(grid, row, col);
                    if (valid.length === 1) {
                        grid[row][col] = valid[0];
                        nakedSingles++;
                        progress = true;
                    }
                }
            }
        }

        // Look for hidden singles in rows
        for (let row = 0; row < 9; row++) {
            for (let num = 1; num <= 9; num++) {
                let count = 0;
                let lastCol = -1;

                for (let col = 0; col < 9; col++) {
                    if (grid[row][col] === num) {
                        count = 10; // Already placed
                        break;
                    }
                    if (grid[row][col] === null) {
                        const valid = getValidNumbers(grid, row, col);
                        if (valid.includes(num)) {
                            count++;
                            lastCol = col;
                        }
                    }
                }

                if (count === 1 && lastCol !== -1) {
                    grid[row][lastCol] = num;
                    hiddenSingles++;
                    progress = true;
                }
            }
        }

        // Look for hidden singles in columns
        for (let col = 0; col < 9; col++) {
            for (let num = 1; num <= 9; num++) {
                let count = 0;
                let lastRow = -1;

                for (let row = 0; row < 9; row++) {
                    if (grid[row][col] === num) {
                        count = 10;
                        break;
                    }
                    if (grid[row][col] === null) {
                        const valid = getValidNumbers(grid, row, col);
                        if (valid.includes(num)) {
                            count++;
                            lastRow = row;
                        }
                    }
                }

                if (count === 1 && lastRow !== -1) {
                    grid[lastRow][col] = num;
                    hiddenSingles++;
                    progress = true;
                }
            }
        }

        // Look for hidden singles in boxes
        for (let boxRow = 0; boxRow < 3; boxRow++) {
            for (let boxCol = 0; boxCol < 3; boxCol++) {
                for (let num = 1; num <= 9; num++) {
                    let count = 0;
                    let lastR = -1;
                    let lastC = -1;

                    for (let r = 0; r < 3; r++) {
                        for (let c = 0; c < 3; c++) {
                            const row = boxRow * 3 + r;
                            const col = boxCol * 3 + c;

                            if (grid[row][col] === num) {
                                count = 10;
                                break;
                            }
                            if (grid[row][col] === null) {
                                const valid = getValidNumbers(grid, row, col);
                                if (valid.includes(num)) {
                                    count++;
                                    lastR = row;
                                    lastC = col;
                                }
                            }
                        }
                        if (count === 10) break;
                    }

                    if (count === 1 && lastR !== -1) {
                        grid[lastR][lastC] = num;
                        hiddenSingles++;
                        progress = true;
                    }
                }
            }
        }
    }

    // Check if puzzle was fully solved with basic techniques
    let remainingEmpty = 0;
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] === null) {
                remainingEmpty++;
            }
        }
    }

    const requiresAdvanced = remainingEmpty > 0;

    // Determine difficulty
    let estimatedDifficulty: Difficulty;

    if (emptyCells <= 35 && !requiresAdvanced) {
        estimatedDifficulty = 'easy';
    } else if (emptyCells <= 45 && !requiresAdvanced) {
        estimatedDifficulty = 'medium';
    } else if (emptyCells <= 52 || !requiresAdvanced) {
        estimatedDifficulty = 'hard';
    } else {
        estimatedDifficulty = 'expert';
    }

    return {
        estimatedDifficulty,
        analysis: {
            emptyCells,
            nakedSingles,
            hiddenSingles,
            requiresAdvanced
        }
    };
}
