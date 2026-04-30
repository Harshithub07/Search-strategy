class Puzzle8Solver {
    constructor(updateCallback) {
        this.updateCallback = updateCallback;
        this.isRunning = false;
        this.delay = 50;
        this.steps = 0;
    }

    async solve(initialState, algo = 'astar') {
        this.isRunning = true;
        this.steps = 0;
        const goalState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        
        if (!this.isSolvable(initialState)) {
            return { success: false, error: 'Puzzle is unsolvable from this state.' };
        }

        const startTime = performance.now();
        let success = false;

        if (algo === 'astar') success = await this.astar(initialState, goalState);
        else if (algo === 'bfs') success = await this.bfs(initialState, goalState);
        else if (algo === 'greedy') success = await this.greedy(initialState, goalState);

        const endTime = performance.now();

        return {
            success,
            time: (endTime - startTime).toFixed(2),
            steps: this.steps
        };
    }

    isSolvable(state) {
        let inversions = 0;
        const flat = state.filter(x => x !== 0);
        for (let i = 0; i < flat.length; i++) {
            for (let j = i + 1; j < flat.length; j++) {
                if (flat[i] > flat[j]) inversions++;
            }
        }
        return inversions % 2 === 0;
    }

    async astar(start, goal) {
        const pq = [{ state: start, g: 0, f: this.manhattan(start, goal) }];
        const visited = new Map([[start.join(','), 0]]);

        while (pq.length > 0) {
            if (!this.isRunning) return false;
            pq.sort((a, b) => a.f - b.f);
            const current = pq.shift();
            this.steps++;

            if (this.steps % 10 === 0) await this.visualize(current.state);

            if (current.state.join(',') === goal.join(',')) {
                await this.visualize(current.state);
                return true;
            }

            for (let neighbor of this.getNeighbors(current.state)) {
                const key = neighbor.join(',');
                const g = current.g + 1;
                if (!visited.has(key) || g < visited.get(key)) {
                    visited.set(key, g);
                    pq.push({ state: neighbor, g, f: g + this.manhattan(neighbor, goal) });
                }
            }
            if (this.steps > 5000) return false;
        }
        return false;
    }

    async greedy(start, goal) {
        const pq = [{ state: start, h: this.manhattan(start, goal) }];
        const visited = new Set([start.join(',')]);

        while (pq.length > 0) {
            if (!this.isRunning) return false;
            pq.sort((a, b) => a.h - b.h);
            const current = pq.shift();
            this.steps++;

            if (this.steps % 5 === 0) await this.visualize(current.state);
            if (current.state.join(',') === goal.join(',')) return true;

            for (let neighbor of this.getNeighbors(current.state)) {
                const key = neighbor.join(',');
                if (!visited.has(key)) {
                    visited.add(key);
                    pq.push({ state: neighbor, h: this.manhattan(neighbor, goal) });
                }
            }
            if (this.steps > 3000) return false;
        }
        return false;
    }

    async bfs(start, goal) {
        const queue = [start];
        const visited = new Set([start.join(',')]);

        while (queue.length > 0) {
            if (!this.isRunning) return false;
            const current = queue.shift();
            this.steps++;

            if (this.steps % 50 === 0) await this.visualize(current);
            if (current.join(',') === goal.join(',')) return true;

            for (let neighbor of this.getNeighbors(current)) {
                const key = neighbor.join(',');
                if (!visited.has(key)) {
                    visited.add(key);
                    queue.push(neighbor);
                }
            }
            if (this.steps > 10000) return false;
        }
        return false;
    }

    getNeighbors(state) {
        const neighbors = [];
        const zeroIndex = state.indexOf(0);
        const r = Math.floor(zeroIndex / 3), c = zeroIndex % 3;
        const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let [dr, dc] of moves) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
                const newState = [...state];
                const newIndex = nr * 3 + nc;
                [newState[zeroIndex], newState[newIndex]] = [newState[newIndex], newState[zeroIndex]];
                neighbors.push(newState);
            }
        }
        return neighbors;
    }

    manhattan(state, goal) {
        let dist = 0;
        for (let i = 0; i < 9; i++) {
            const val = state[i];
            if (val !== 0) {
                const targetIdx = goal.indexOf(val);
                dist += Math.abs(Math.floor(i / 3) - Math.floor(targetIdx / 3)) +
                        Math.abs((i % 3) - (targetIdx % 3));
            }
        }
        return dist;
    }

    async visualize(state) {
        this.updateCallback(state, this.steps);
        if (this.delay > 0) await new Promise(r => setTimeout(r, this.delay));
    }

    handleManualMove(state, index) {
        const zeroIndex = state.indexOf(0);
        const r = Math.floor(index / 3), c = index % 3;
        const zr = Math.floor(zeroIndex / 3), zc = zeroIndex % 3;
        if (Math.abs(r - zr) + Math.abs(c - zc) === 1) {
            const newState = [...state];
            [newState[index], newState[zeroIndex]] = [newState[zeroIndex], newState[index]];
            return newState;
        }
        return state;
    }

    stop() { this.isRunning = false; }
    setDelay(delay) { this.delay = delay; }
}
