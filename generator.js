class SudokuGenerator {
    constructor(solver) {
        this.solver = solver;
    }

    generate(difficulty = 'medium') {
        // 1. Start with a blank board
        let board = Array(9).fill().map(() => Array(9).fill(0));
        
        // 2. Fill the diagonal 3x3 boxes (they are independent)
        this.fillDiagonal(board);
        
        // 3. Fill the rest of the board using the solver (sync version)
        this.solveSync(board);
        
        // 4. Remove cells based on difficulty
        const clues = {
            'easy': 40,
            'medium': 32,
            'hard': 24,
            'insane': 17
        };
        
        const countToRemove = 81 - (clues[difficulty] || 32);
        return this.removeDigits(board, countToRemove);
    }

    fillDiagonal(board) {
        for (let i = 0; i < 9; i += 3) {
            this.fillBox(board, i, i);
        }
    }

    fillBox(board, row, col) {
        let num;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                do {
                    num = Math.floor(Math.random() * 9) + 1;
                } while (!this.isSafeInBox(board, row, col, num));
                board[row + i][col + j] = num;
            }
        }
    }

    isSafeInBox(board, rowStart, colStart, num) {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[rowStart + i][colStart + j] === num) return false;
            }
        }
        return true;
    }

    // A simple synchronous solver for generation
    solveSync(board) {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === 0) {
                    let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
                    // Shuffle numbers for random board
                    nums.sort(() => Math.random() - 0.5);
                    
                    for (let num of nums) {
                        if (this.isValid(board, row, col, num)) {
                            board[row][col] = num;
                            if (this.solveSync(board)) return true;
                            board[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    isValid(board, row, col, num) {
        for (let x = 0; x < 9; x++) if (board[row][x] === num) return false;
        for (let x = 0; x < 9; x++) if (board[x][col] === num) return false;
        let startRow = row - (row % 3), startCol = col - (col % 3);
        for (let i = 0; i < 3; i++)
            for (let j = 0; j < 3; j++)
                if (board[i + startRow][j + startCol] === num) return false;
        return true;
    }

    removeDigits(board, count) {
        let res = board.map(row => [...row]);
        let attempts = count;
        while (attempts > 0) {
            let cellId = Math.floor(Math.random() * 81);
            let i = Math.floor(cellId / 9);
            let j = cellId % 9;
            if (res[i][j] !== 0) {
                res[i][j] = 0;
                attempts--;
            }
        }
        return res;
    }
}
