class PathfindingSolver {
    constructor(updateCallback) {
        this.updateCallback = updateCallback;
        this.isRunning = false;
        this.delay = 10;
    }

    async solve(grid, startNode, endNode, algorithm = 'astar') {
        this.isRunning = true;
        const startTime = performance.now();
        let success = false;

        if (algorithm === 'astar') {
            success = await this.astar(grid, startNode, endNode);
        } else if (algorithm === 'dijkstra') {
            success = await this.dijkstra(grid, startNode, endNode);
        } else if (algorithm === 'bfs') {
            success = await this.bfs(grid, startNode, endNode);
        }

        const endTime = performance.now();
        return {
            success,
            time: (endTime - startTime).toFixed(2)
        };
    }

    async astar(grid, start, end) {
        const rows = grid.length;
        const cols = grid[0].length;
        const openSet = [start];
        const cameFrom = new Map();
        const gScore = new Map();
        const fScore = new Map();

        const nodeKey = (n) => `${n.r},${n.c}`;
        gScore.set(nodeKey(start), 0);
        fScore.set(nodeKey(start), this.heuristic(start, end));

        while (openSet.length > 0) {
            if (!this.isRunning) return false;

            // Get node with lowest fScore
            openSet.sort((a, b) => fScore.get(nodeKey(a)) - fScore.get(nodeKey(b)));
            const current = openSet.shift();

            if (current.r === end.r && current.c === end.c) {
                await this.reconstructPath(cameFrom, current);
                return true;
            }

            await this.visualize(current.r, current.c, 'visited');

            const neighbors = this.getNeighbors(grid, current);
            for (let neighbor of neighbors) {
                if (grid[neighbor.r][neighbor.c] === 'wall') continue;

                const tentativeGScore = gScore.get(nodeKey(current)) + 1;
                const neighborKey = nodeKey(neighbor);

                if (!gScore.has(neighborKey) || tentativeGScore < gScore.get(neighborKey)) {
                    cameFrom.set(neighborKey, current);
                    gScore.set(neighborKey, tentativeGScore);
                    fScore.set(neighborKey, tentativeGScore + this.heuristic(neighbor, end));
                    
                    if (!openSet.find(n => n.r === neighbor.r && n.c === neighbor.c)) {
                        openSet.push(neighbor);
                        await this.visualize(neighbor.r, neighbor.c, 'discovery');
                    }
                }
            }
        }
        return false;
    }

    async bfs(grid, start, end) {
        const queue = [start];
        const visited = new Set([`${start.r},${start.c}`]);
        const cameFrom = new Map();

        while (queue.length > 0) {
            if (!this.isRunning) return false;
            const current = queue.shift();

            if (current.r === end.r && current.c === end.c) {
                await this.reconstructPath(cameFrom, current);
                return true;
            }

            await this.visualize(current.r, current.c, 'visited');

            const neighbors = this.getNeighbors(grid, current);
            for (let neighbor of neighbors) {
                const key = `${neighbor.r},${neighbor.c}`;
                if (!visited.has(key) && grid[neighbor.r][neighbor.c] !== 'wall') {
                    visited.add(key);
                    cameFrom.set(key, current);
                    queue.push(neighbor);
                    await this.visualize(neighbor.r, neighbor.c, 'discovery');
                }
            }
        }
        return false;
    }

    async dijkstra(grid, start, end) {
        // For unweighted grid, Dijkstra is same as BFS with distance tracking
        return this.bfs(grid, start, end);
    }

    heuristic(a, b) {
        return Math.abs(a.r - b.r) + Math.abs(a.c - b.c); // Manhattan
    }

    getNeighbors(grid, node) {
        const neighbors = [];
        const { r, c } = node;
        if (r > 0) neighbors.push({ r: r - 1, c });
        if (r < grid.length - 1) neighbors.push({ r: r + 1, c });
        if (c > 0) neighbors.push({ r, c: c - 1 });
        if (c < grid[0].length - 1) neighbors.push({ r, c: c + 1 });
        return neighbors;
    }

    async reconstructPath(cameFrom, current) {
        let node = current;
        while (cameFrom.has(`${node.r},${node.c}`)) {
            node = cameFrom.get(`${node.r},${node.c}`);
            await this.visualize(node.r, node.c, 'path');
        }
    }

    async visualize(r, c, state) {
        this.updateCallback(r, c, state);
        if (this.delay > 0) {
            await new Promise(resolve => setTimeout(resolve, this.delay));
        }
    }

    stop() { this.isRunning = false; }
    setDelay(delay) { this.delay = delay; }
}
