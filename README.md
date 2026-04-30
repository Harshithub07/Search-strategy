# AI Search Strategy Hub

Welcome to the **AI Search Strategy Hub**, an interactive, premium web-based platform designed to demonstrate the power, logic, and efficiency of various Artificial Intelligence search algorithms. This platform provides real-time visualizations and gameplay for classic computer science problems, allowing users to understand how different algorithms navigate state spaces to find optimal solutions.

## 🚀 Features

The platform includes several interactive modules, each focusing on a specific problem and algorithmic approach:

### 1. Sudoku Intelligence Visualizer
- **Problem:** Constraint Satisfaction Problem (CSP).
- **Algorithms:** Simple Backtracking and Optimized MRV (Minimum Remaining Values) Heuristic.
- **Features:** Real-time visualization of the solver, adjustable execution speed, difficulty levels (Easy to Insane), and conflict detection.

### 2. N-Queens Challenge
- **Problem:** State-Space Search & Combinatorial Optimization.
- **Algorithm:** Recursive Backtracking.
- **Features:** Adjustable board size (N from 4 to 12), step-by-step visualization of queen placement, and backtracking logic.

### 3. Pathfinding Visualizer
- **Problem:** Graph Search & Shortest Path.
- **Algorithms:** A* Search (Heuristic), Dijkstra's Algorithm, Breadth-First Search (BFS).
- **Features:** Interactive grid where users can draw walls/obstacles, drag start and end points, and compare the exploration efficiency of different algorithms.

### 4. 8-Puzzle Solver
- **Problem:** Sliding Tile State-Space Exploration.
- **Algorithms:** A* (Optimal, Manhattan Distance), Greedy Best-First, Breadth-First (Slow).
- **Features:** Solvability checking, interactive shuffling, and visual step-by-step resolution.

### 5. Unbeatable Tic-Tac-Toe
- **Problem:** Adversarial Search (Zero-Sum Game).
- **Algorithms:** Minimax with Alpha-Beta Pruning.
- **Features:** Play against an AI that explores all possible future moves to ensure it never loses.

### 6. Learning Center
An integrated encyclopedia providing a deep dive into the mathematics and logic behind the implemented search algorithms.

### 7. Global Performance Insights Dashboard
A real-time dashboard comparing the efficiency of the algorithms, tracking metrics like average steps, states visited, and A* vs. BFS discovery rates.

## 🛠️ Technology Stack

This project is built using standard web technologies with a focus on modern, premium UI/UX design:

*   **HTML5**
*   **CSS3** (Vanilla CSS with custom properties, flexbox/grid layouts, and responsive design)
*   **JavaScript (Vanilla ES6+)** (No external JS frameworks or libraries)
*   **Fonts:** Outfit and JetBrains Mono (via Google Fonts)
*   **Icons:** FontAwesome 6.4.0

## 💻 How to Run

Since this is a vanilla HTML/CSS/JS application, no build tools or package managers are required.

1.  Clone or download this repository to your local machine.
2.  Navigate to the project directory.
3.  Open the `index.html` file in any modern web browser (Chrome, Firefox, Edge, Safari).

Alternatively, you can serve the directory using a simple local server if you prefer (e.g., `python -m http.server`, `npx serve`, or the Live Server extension in VS Code).

## 📁 Project Structure

*   `index.html`: The main HTML file containing the layout, navigation, and view structures for all modules.
*   `style.css`: The central stylesheet containing the premium design system, variables, and component styles.
*   `main.js`: Handles global UI logic, view switching, dashboard updates, and event listeners.
*   `solver.js` & `generator.js`: Logic for the Sudoku visualizer.
*   `nqueens.js`: Logic for the N-Queens constraint satisfaction solver.
*   `pathfinding.js`: Logic and grid management for the Pathfinding visualizer.
*   `puzzle8.js`: Logic for the 8-Puzzle sliding tile game and solvers.
*   `tictactoe.js`: Logic for the Minimax-powered Tic-Tac-Toe game.

## 🤝 Contributing

Contributions to improve the algorithms, add new search problems (e.g., Connect 4, Knight's Tour), or enhance the UI/UX are welcome. Feel free to fork the repository and submit a pull request.
