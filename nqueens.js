class NQueensSolver {
    constructor(updateCallback) {
        this.updateCallback = updateCallback;
        this.board = [];
        this.isRunning = false;
        this.delay = 100;
        this.steps = 0;
    }

    async solve(n) {
        this.isRunning = true;
        this.steps = 0;
        this.board = Array(n).fill().map(() => Array(n).fill(0));
        
        const startTime = performance.now();
        const success = await this.backtrack(0, n);
        const endTime = performance.now();

        return {
            success,
            time: (endTime - startTime).toFixed(2),
            steps: this.steps
        };
    }

    async backtrack(row, n) {
        if (!this.isRunning) return false;
        if (row === n) return true;

        for (let col = 0; col < n; col++) {
            if (!this.isRunning) return false;

            if (this.isSafe(row, col, n)) {
                this.board[row][col] = 1;
                this.steps++;
                
                await this.visualize(row, col, 1, 'searching');

                if (await this.backtrack(row + 1, n)) {
                    return true;
                }

                // Backtrack
                this.board[row][col] = 0;
                await this.visualize(row, col, 0, 'backtracking');
            }
        }
        return false;
    }

    isSafe(row, col, n) {
        // Check column
        for (let i = 0; i < row; i++) {
            if (this.board[i][col] === 1) return false;
        }

        // Check upper-left diagonal
        for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
            if (this.board[i][j] === 1) return false;
        }

        // Check upper-right diagonal
        for (let i = row, j = col; i >= 0 && j < n; i--, j++) {
            if (this.board[i][j] === 1) return false;
        }

        return true;
    }

    async visualize(row, col, value, state) {
        this.updateCallback(row, col, value, state, this.steps);
        if (this.delay > 0) {
            await new Promise(resolve => setTimeout(resolve, this.delay));
        }
    }

    stop() {
        this.isRunning = false;
    }

    setDelay(delay) {
        this.delay = delay;
    }
}
