class TicTacToeSolver {
    constructor() {
        this.board = Array(9).fill(null);
        this.aiPlayer = 'O';
        this.humanPlayer = 'X';
    }

    getBestMove(board) {
        let bestScore = -Infinity;
        let move = null;
        
        for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
                board[i] = this.aiPlayer;
                let score = this.minimax(board, 0, false, -Infinity, Infinity);
                board[i] = null;
                if (score > bestScore) {
                    bestScore = score;
                    move = i;
                }
            }
        }
        return move;
    }

    minimax(board, depth, isMaximizing, alpha, beta) {
        let result = this.checkWinner(board);
        if (result !== null) {
            if (result === this.aiPlayer) return 10 - depth;
            if (result === this.humanPlayer) return depth - 10;
            return 0;
        }

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = this.aiPlayer;
                    let score = this.minimax(board, depth + 1, false, alpha, beta);
                    board[i] = null;
                    bestScore = Math.max(score, bestScore);
                    alpha = Math.max(alpha, score);
                    if (beta <= alpha) break;
                }
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === null) {
                    board[i] = this.humanPlayer;
                    let score = this.minimax(board, depth + 1, true, alpha, beta);
                    board[i] = null;
                    bestScore = Math.min(score, bestScore);
                    beta = Math.min(beta, score);
                    if (beta <= alpha) break;
                }
            }
            return bestScore;
        }
    }

    checkWinner(board) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        for (let [a, b, c] of lines) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        if (!board.includes(null)) return 'draw';
        return null;
    }
}
