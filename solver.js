class SudokuSolver {
    constructor(updateCallback) {
        this.board = Array(9).fill().map(() => Array(9).fill(0));
        this.updateCallback = updateCallback;
        this.steps = 0;
        this.backtracks = 0;
        this.isRunning = false;
        this.delay = 50;
        this.lastUpdateTime = 0;
        this.updateThreshold = 100; // Update UI every X steps if delay is 0
    }

    setBoard(grid) {
        this.board = grid.map(row => [...row]);
    }

    setDelay(delay) {
        this.delay = delay;
    }

    stop() {
        this.isRunning = false;
    }

    async solve(algorithm = 'backtracking') {
        this.isRunning = true;
        this.steps = 0;
        this.backtracks = 0;
        const startTime = performance.now();

        let success = false;
        try {
            if (algorithm === 'backtracking') {
                success = await this.backtrackingSearch();
            } else {
                success = await this.mrvSearch();
            }
        } catch (e) {
            console.error("Solver error:", e);
        }

        const endTime = performance.now();
        // Final UI update to show complete board
        this.updateCallback(null, null, null, 'final', this.steps, this.backtracks, this.board);
        
        return {
            success,
            time: (endTime - startTime).toFixed(2),
            steps: this.steps,
            backtracks: this.backtracks
        };
    }

    async backtrackingSearch() {
        if (!this.isRunning) return false;

        const emptyCell = this.findEmptyCell();
        if (!emptyCell) return true;

        const [row, col] = emptyCell;

        for (let num = 1; num <= 9; num++) {
            if (!this.isRunning) return false;

            if (this.isValid(null, row, col, num)) {
                this.board[row][col] = num;
                this.steps++;
                
                // Visualization update
                await this.visualize(row, col, num, 'searching');

                if (await this.backtrackingSearch()) {
                    return true;
                }

                // Backtrack
                this.board[row][col] = 0;
                this.backtracks++;
                await this.visualize(row, col, 0, 'backtracking');
            }
        }
        return false;
    }

    async mrvSearch() {
        if (!this.isRunning) return false;

        const emptyCell = this.findMRVCell();
        if (!emptyCell) return true;

        const [row, col] = emptyCell;

        // Get possible values for this cell
        const possibleValues = this.getPossibleValues(row, col);

        for (let num of possibleValues) {
            if (!this.isRunning) return false;

            this.board[row][col] = num;
            this.steps++;
            
            await this.visualize(row, col, num, 'searching');

            if (await this.mrvSearch()) {
                return true;
            }

            // Backtrack
            this.board[row][col] = 0;
            this.backtracks++;
            await this.visualize(row, col, 0, 'backtracking');
        }
        return false;
    }

    findEmptyCell() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (this.board[r][c] === 0) return [r, c];
            }
        }
        return null;
    }

    findMRVCell() {
        let minOptions = 10;
        let bestCell = null;

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (this.board[r][c] === 0) {
                    const options = this.getPossibleValues(r, c).length;
                    if (options < minOptions) {
                        minOptions = options;
                        bestCell = [r, c];
                    }
                }
            }
        }
        return bestCell;
    }

    getPossibleValues(row, col) {
        const values = [];
        for (let num = 1; num <= 9; num++) {
            if (this.isValid(null, row, col, num)) {
                values.push(num);
            }
        }
        return values;
    }

    isValid(board, row, col, num) {
        if (!board) board = this.board;
        // Check row
        for (let x = 0; x < 9; x++) {
            if (board[row][x] === num) return false;
        }

        // Check column
        for (let x = 0; x < 9; x++) {
            if (board[x][col] === num) return false;
        }

        // Check 3x3 box
        let startRow = row - (row % 3);
        let startCol = col - (col % 3);
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i + startRow][j + startCol] === num) return false;
            }
        }

        return true;
    }

    async visualize(row, col, value, state) {
        if (this.delay > 0) {
            this.updateCallback(row, col, value, state, this.steps, this.backtracks);
            await new Promise(resolve => setTimeout(resolve, this.delay));
        }
    }
}
