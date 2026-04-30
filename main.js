class NQueensManager {
    constructor(app) {
        this.app = app;
        this.solver = new NQueensSolver(this.updateUI.bind(this));
        this.cells = [];
        this.n = 8;
        this.init();
    }

    init() {
        this.renderGrid();
        document.getElementById('nqueens-start').addEventListener('click', () => this.start());
        document.getElementById('nqueens-stop').addEventListener('click', () => this.stop());
        document.getElementById('nqueens-n').addEventListener('change', (e) => {
            this.n = parseInt(e.target.value);
            this.renderGrid();
        });
    }

    renderGrid() {
        const grid = document.getElementById('nqueens-grid');
        grid.style.gridTemplateColumns = `repeat(${this.n}, 1fr)`;
        grid.innerHTML = '';
        this.cells = [];
        for (let i = 0; i < this.n * this.n; i++) {
            const cell = document.createElement('div');
            cell.className = 'chess-cell';
            const r = Math.floor(i / this.n);
            const c = i % this.n;
            if ((r + c) % 2 === 1) cell.classList.add('dark');
            grid.appendChild(cell);
            this.cells.push(cell);
        }
    }

    updateUI(row, col, value, state, steps) {
        const index = row * this.n + col;
        const cell = this.cells[index];
        cell.innerText = value === 1 ? '♛' : '';
        cell.classList.remove('searching', 'backtracking');
        if (state) cell.classList.add(state);
    }

    async start() {
        this.solver.setDelay(101 - document.getElementById('nqueens-speed').value);
        document.getElementById('nqueens-start').classList.add('hidden');
        document.getElementById('nqueens-stop').classList.remove('hidden');
        await this.solver.solve(this.n);
        document.getElementById('nqueens-start').classList.remove('hidden');
        document.getElementById('nqueens-stop').classList.add('hidden');
    }

    stop() { this.solver.stop(); }
}

class PathfindingManager {
    constructor(app) {
        this.app = app;
        this.solver = new PathfindingSolver(this.updateUI.bind(this));
        this.rows = 15;
        this.cols = 30;
        this.grid = [];
        this.cells = [];
        this.startNode = { r: 7, c: 5 };
        this.endNode = { r: 7, c: 24 };
        this.isDrawing = false;
        this.init();
    }

    init() {
        this.renderGrid();
        document.getElementById('path-start').addEventListener('click', () => this.start());
        document.getElementById('path-stop').addEventListener('click', () => this.stop());
        document.getElementById('path-clear').addEventListener('click', () => this.renderGrid());
    }

    renderGrid() {
        const gridEl = document.getElementById('path-grid');
        gridEl.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
        gridEl.innerHTML = '';
        this.cells = [];
        this.grid = Array(this.rows).fill().map(() => Array(this.cols).fill('empty'));

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const cell = document.createElement('div');
                cell.className = 'path-node';
                if (r === this.startNode.r && c === this.startNode.c) cell.classList.add('start');
                if (r === this.endNode.r && c === this.endNode.c) cell.classList.add('end');
                
                cell.addEventListener('mousedown', (e) => {
                    if (cell.classList.contains('start')) this.draggedNode = 'start';
                    else if (cell.classList.contains('end')) this.draggedNode = 'end';
                    else {
                        this.isDrawing = true;
                        cell.classList.toggle('wall');
                        this.grid[r][c] = cell.classList.contains('wall') ? 'wall' : 'empty';
                    }
                });

                cell.addEventListener('mouseenter', () => {
                    if (this.draggedNode) {
                        this.moveNode(r, c, this.draggedNode);
                    } else if (this.isDrawing && !cell.classList.contains('start') && !cell.classList.contains('end')) {
                        cell.classList.add('wall');
                        this.grid[r][c] = 'wall';
                    }
                });

                cell.addEventListener('mouseup', () => {
                    this.isDrawing = false;
                    this.draggedNode = null;
                });

                gridEl.appendChild(cell);
                this.cells.push(cell);
            }
        }
    }

    moveNode(r, c, type) {
        if (type === 'start') {
            this.cells[this.startNode.r * this.cols + this.startNode.c].classList.remove('start');
            this.startNode = { r, c };
            this.cells[r * this.cols + c].classList.add('start');
        } else {
            this.cells[this.endNode.r * this.cols + this.endNode.c].classList.remove('end');
            this.endNode = { r, c };
            this.cells[r * this.cols + c].classList.add('end');
        }
    }

    updateUI(r, c, state) {
        const index = r * this.cols + c;
        const cell = this.cells[index];
        if (!cell.classList.contains('start') && !cell.classList.contains('end')) {
            cell.classList.remove('visited', 'discovery', 'path');
            if (state) cell.classList.add(state);
        }
    }

    async start() {
        document.getElementById('path-start').classList.add('hidden');
        document.getElementById('path-stop').classList.remove('hidden');
        await this.solver.solve(this.grid, this.startNode, this.endNode, document.getElementById('path-algo').value);
        document.getElementById('path-start').classList.remove('hidden');
        document.getElementById('path-stop').classList.add('hidden');
    }

    stop() { this.solver.stop(); }
}

class Puzzle8Manager {
    constructor(app) {
        this.app = app;
        this.solver = new Puzzle8Solver(this.updateUI.bind(this));
        this.state = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        this.init();
    }

    init() {
        this.render();
        document.getElementById('puzzle8-start').addEventListener('click', () => this.start());
        document.getElementById('puzzle8-stop').addEventListener('click', () => this.stop());
        document.getElementById('puzzle8-shuffle').addEventListener('click', () => this.shuffle());
    }

    shuffle() {
        this.solver.stop();
        // Generate random solvable state
        let states = [[1, 2, 3, 4, 5, 6, 7, 8, 0]];
        for (let i = 0; i < 500; i++) {
            const neighbors = this.solver.getNeighbors(states[states.length - 1]);
            states.push(neighbors[Math.floor(Math.random() * neighbors.length)]);
        }
        this.state = states[states.length - 1];
        this.render();
        this.updateStatus();
    }

    updateStatus() {
        const status = document.getElementById('puzzle8-status');
        const isSolvable = this.solver.isSolvable(this.state);
        status.innerText = `Puzzle Status: ${isSolvable ? 'Solvable' : 'Unsolvable'}`;
        status.style.color = isSolvable ? 'var(--success)' : 'var(--danger)';
    }

    render() {
        const grid = document.getElementById('puzzle8-grid');
        grid.innerHTML = '';
        this.state.forEach((val, i) => {
            const tile = document.createElement('div');
            tile.className = 'puzzle-tile';
            if (val === 0) tile.classList.add('empty');
            else {
                tile.innerText = val;
                tile.addEventListener('click', () => {
                    this.state = this.solver.handleManualMove(this.state, i);
                    this.render();
                    this.updateStatus();
                });
            }
            grid.appendChild(tile);
        });
    }

    updateUI(state, steps) {
        this.state = state;
        this.render();
        this.app.updateStat('puzzle-states', steps);
    }

    async start() {
        if (!this.solver.isSolvable(this.state)) {
            alert("This puzzle configuration is unsolvable. Please shuffle or move tiles.");
            return;
        }
        document.getElementById('puzzle8-start').classList.add('hidden');
        document.getElementById('puzzle8-stop').classList.remove('hidden');
        
        const algo = document.getElementById('puzzle8-algo').value;
        const result = await this.solver.solve(this.state, algo);
        
        document.getElementById('puzzle8-start').classList.remove('hidden');
        document.getElementById('puzzle8-stop').classList.add('hidden');
        
        if (!result.success && this.solver.isRunning) {
            alert("Search limit reached without finding a solution.");
        }
    }

    stop() { this.solver.stop(); }
}

class TicTacToeManager {
    constructor(app) {
        this.app = app;
        this.solver = new TicTacToeSolver();
        this.board = Array(9).fill(null);
        this.cells = [];
        this.isGameOver = false;
        this.init();
    }

    init() {
        const grid = document.getElementById('ttt-grid');
        grid.innerHTML = '';
        this.cells = [];
        for (let i = 0; i < 9; i++) {
            const cell = document.createElement('div');
            cell.className = 'ttt-cell';
            cell.addEventListener('click', () => this.handleMove(i));
            grid.appendChild(cell);
            this.cells.push(cell);
        }
        document.getElementById('ttt-restart').addEventListener('click', () => this.restart());
    }

    async handleMove(i) {
        if (this.board[i] || this.isGameOver) return;

        // Human Move
        this.makeMove(i, 'X');
        if (this.checkEnd()) return;

        // AI Move
        document.getElementById('ttt-status').innerText = "AI Thinking...";
        await new Promise(r => setTimeout(r, 500));
        const aiMove = this.solver.getBestMove(this.board);
        this.makeMove(aiMove, 'O');
        this.checkEnd();
    }

    makeMove(i, player) {
        this.board[i] = player;
        this.cells[i].innerText = player;
        this.cells[i].classList.add(player.toLowerCase());
    }

    checkEnd() {
        const winner = this.solver.checkWinner(this.board);
        const status = document.getElementById('ttt-status');
        if (winner) {
            this.isGameOver = true;
            if (winner === 'draw') status.innerText = "It's a Draw!";
            else status.innerText = winner === 'X' ? "You Won!" : "AI Won!";
            status.style.color = winner === 'X' ? 'var(--success)' : 'var(--danger)';
            return true;
        }
        status.innerText = "Your Turn (X)";
        return false;
    }

    restart() {
        this.board = Array(9).fill(null);
        this.isGameOver = false;
        this.cells.forEach(c => {
            c.innerText = '';
            c.classList.remove('x', 'o');
        });
        document.getElementById('ttt-status').innerText = "Your Turn (X)";
        document.getElementById('ttt-status').style.color = 'var(--accent-blue)';
    }
}

class App {
    constructor() {
        this.solver = new SudokuSolver(this.updateCellUI.bind(this));
        this.generator = new SudokuGenerator(this.solver);
        this.cells = [];
        this.history = JSON.parse(localStorage.getItem('sudoku_history') || '[]');
        this.currentDifficulty = 'easy';
        this.isSolving = false;
        
        this.init();
    }

    init() {
        this.initGrid();
        this.setupEventListeners();
        this.updateHistoryUI();
        this.generateNewPuzzle();
        this.setupNavigation();
        
        // Initialize other managers
        this.nqueens = new NQueensManager(this);
        this.pathfinding = new PathfindingManager(this);
        this.puzzle8 = new Puzzle8Manager(this);
        this.tictactoe = new TicTacToeManager(this);
    }
    
    // ... (rest of the App class remains same, just ensuring navigation works)
    setupNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const viewId = e.currentTarget.dataset.view;
                this.switchView(viewId);
            });
        });
    }

    switchView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`view-${viewId}`).classList.add('active');
        
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`[data-view="${viewId}"]`).classList.add('active');
        
        if (viewId === 'insights') this.updateInsights();
    }

    // Keep all previous Sudoku methods...
    initGrid() {
        const gridElement = document.getElementById('sudoku-grid');
        if (!gridElement) return;
        gridElement.innerHTML = '';
        this.cells = [];
        for (let i = 0; i < 81; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.contentEditable = true;
            cell.dataset.index = i;
            cell.addEventListener('input', (e) => this.handleCellInput(e, i));
            gridElement.appendChild(cell);
            this.cells.push(cell);
        }
    }

    handleCellInput(e, index) {
        const val = e.target.innerText;
        if (!/^[1-9]$/.test(val)) e.target.innerText = '';
        this.checkConflicts();
    }

    getBoardFromUI() {
        const board = [];
        for (let r = 0; r < 9; r++) {
            const row = [];
            for (let c = 0; c < 9; c++) {
                const val = this.cells[r * 9 + c].innerText;
                row.push(val === '' ? 0 : parseInt(val));
            }
            board.push(row);
        }
        return board;
    }

    setBoardToUI(board, isFixed = true) {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const val = board[r][c];
                const cell = this.cells[r * 9 + c];
                cell.innerText = val === 0 ? '' : val;
                cell.classList.remove('fixed', 'searching', 'backtracking', 'conflict');
                if (val !== 0 && isFixed) {
                    cell.classList.add('fixed');
                    cell.contentEditable = false;
                } else {
                    cell.contentEditable = true;
                }
            }
        }
        this.checkConflicts();
    }

    checkConflicts() {
        const board = this.getBoardFromUI();
        const conflicts = new Set();
        const alert = document.getElementById('conflict-alert');
        this.cells.forEach(c => c.classList.remove('conflict'));
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const val = board[r][c];
                if (val !== 0) {
                    board[r][c] = 0;
                    if (!this.solver.isValid(board, r, c, val)) conflicts.add(r * 9 + c);
                    board[r][c] = val;
                }
            }
        }
        if (conflicts.size > 0) {
            conflicts.forEach(idx => this.cells[idx].classList.add('conflict'));
            if (alert) alert.style.display = 'block';
            return false;
        } else {
            if (alert) alert.style.display = 'none';
            return true;
        }
    }

    setupEventListeners() {
        const start = document.getElementById('start-solve');
        if (start) start.addEventListener('click', () => this.startSolving());
        const stop = document.getElementById('stop-solve');
        if (stop) stop.addEventListener('click', () => this.stopSolving());
        const gen = document.getElementById('generate-new');
        if (gen) gen.addEventListener('click', () => this.generateNewPuzzle());
        const clear = document.getElementById('clear-board');
        if (clear) clear.addEventListener('click', () => this.clearBoard());
        
        document.querySelectorAll('.pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
                e.target.classList.add('active');
                this.currentDifficulty = e.target.dataset.diff;
            });
        });
    }

    async generateNewPuzzle() {
        const puzzle = this.generator.generate(this.currentDifficulty);
        this.setBoardToUI(puzzle);
    }

    clearBoard() {
        this.cells.forEach(c => {
            c.innerText = '';
            c.classList.remove('fixed', 'conflict');
            c.contentEditable = true;
        });
    }

    updateCellUI(row, col, value, state, steps, backtracks, finalBoard) {
        if (state === 'final') {
            if (finalBoard) this.setBoardToUI(finalBoard, false);
            return;
        }
        const cell = this.cells[row * 9 + col];
        cell.innerText = value === 0 ? '' : value;
        cell.classList.remove('searching', 'backtracking');
        if (state) cell.classList.add(state);
        document.getElementById('stat-steps').innerText = steps;
        document.getElementById('stat-backtracks').innerText = backtracks;
        
        // Update stats for insights
        this.updateStat('sudoku-steps', steps);
    }

    updateStat(id, value) {
        const el = document.getElementById(`insight-${id}`);
        if (el) el.innerText = value;
    }

    async startSolving() {
        if (!this.checkConflicts()) return;
        const board = this.getBoardFromUI();
        this.solver.setBoard(board);
        this.solver.setDelay(101 - document.getElementById('speed-slider').value);
        this.toggleUIState(true);
        const result = await this.solver.solve(document.getElementById('algorithm-select').value);
        this.toggleUIState(false);
        if (result.success) {
            document.getElementById('stat-time').innerText = result.time + 'ms';
            this.saveRun(result);
            this.updateStat('sudoku-steps', result.steps);
        }
    }

    stopSolving() { this.solver.stop(); this.toggleUIState(false); }

    toggleUIState(isSolving) {
        document.getElementById('start-solve').classList.toggle('hidden', isSolving);
        document.getElementById('stop-solve').classList.toggle('hidden', !isSolving);
    }

    saveRun(result) {
        const run = { timestamp: new Date().toLocaleString(), steps: result.steps, time: result.time };
        this.history.unshift(run);
        if (this.history.length > 10) this.history.pop();
        localStorage.setItem('sudoku_history', JSON.stringify(this.history));
        this.updateHistoryUI();
    }

    updateHistoryUI() {
        const body = document.getElementById('history-body');
        if (!body) return;
        body.innerHTML = this.history.map(run => `<tr><td>${run.timestamp}</td><td>Sudoku</td><td>-</td><td>${run.steps}</td><td>${run.time}ms</td></tr>`).join('');
    }

    updateInsights() {
        // Update dynamic bars
        document.getElementById('bar-path-astar').style.width = '30%';
        document.getElementById('bar-path-bfs').style.width = '100%';
    }
}

const app = new App();
window.app = app;
