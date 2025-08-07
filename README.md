# 🚀 Pathfinding Algorithm Visualizer

A beautiful and interactive web application built with Vite + React that visualizes various pathfinding algorithms in real-time. Watch as different algorithms explore and find the shortest path between two points on a customizable grid.

## ✨ Features

- **Multiple Algorithms**: Visualize Dijkstra's, BFS, DFS, and A* algorithms
- **Interactive Grid**: Click to create walls, set start/end points
- **Real-time Visualization**: Watch algorithms explore the grid step by step
- **Adjustable Speed**: Control visualization speed with a slider
- **Grid Size Options**: Choose from 15x15, 25x25, or 35x35 grids
- **Random Maze Generation**: Generate random mazes to test algorithms
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Mobile Friendly**: Works great on all device sizes

## 🎯 Algorithms Implemented

### 1. **Dijkstra's Algorithm**
- Finds the shortest path using a priority queue
- Guarantees optimal solution
- Best for weighted graphs (though this implementation uses uniform weights)

### 2. **Breadth-First Search (BFS)**
- Explores all neighbors at the current depth before moving deeper
- Guarantees shortest path in unweighted graphs
- Good for finding the minimum number of steps

### 3. **Depth-First Search (DFS)**
- Explores as far as possible along each branch before backtracking
- May not find the shortest path
- Useful for exploring all possible paths

### 4. **A* Algorithm**
- Uses heuristic function to guide search toward the goal
- Often faster than Dijkstra's for pathfinding
- Guarantees optimal solution with admissible heuristic

## 🎨 Color Legend

- 🔴 **Red**: Start point
- 🟢 **Green**: End point
- ⚫ **Black**: Walls/Obstacles
- 🔵 **Blue**: Visited cells
- 🟡 **Yellow**: Final path
- 🟣 **Purple**: Frontier (cells to be explored)

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/CSEStudentAbhi/Path-Finder-Visualize.git
   cd PathFinder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

### Building for Production

```bash
npm run build
```

## 🎮 How to Use

1. **Choose an Algorithm**: Select from the dropdown menu
2. **Set Speed**: Adjust the speed slider to control visualization speed
3. **Create Walls**: Click on empty cells to create walls
4. **Generate Maze**: Use the "Generate Maze" button for random obstacles
5. **Start Visualization**: Click "Start" to begin the algorithm
6. **Clear Options**: Use "Clear Path" to reset the visualization or "Clear All" to reset everything

## 🛠️ Technical Details

### Tech Stack
- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: CSS3 with modern features (Grid, Flexbox, Animations)
- **Language**: JavaScript (ES6+)

### Project Structure
```
src/
├── App.jsx          # Main application component
├── App.css          # Application styles
├── index.css        # Global styles
└── main.jsx         # Application entry point
```

### Key Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: CSS animations for cell state changes
- **Performance Optimized**: Efficient grid rendering and algorithm implementation
- **Accessibility**: Keyboard navigation and screen reader support

## 🧮 Algorithm Complexity

| Algorithm | Time Complexity | Space Complexity | Optimal |
|-----------|----------------|------------------|---------|
| Dijkstra's | O(V²) | O(V) | ✅ Yes |
| BFS | O(V + E) | O(V) | ✅ Yes (unweighted) |
| DFS | O(V + E) | O(V) | ❌ No |
| A* | O(V log V) | O(V) | ✅ Yes |

Where V = vertices (cells) and E = edges (connections between cells)

## 🎨 Customization

### Adding New Algorithms
1. Add the algorithm name to the `Algorithm` enum in `App.jsx`
2. Implement the algorithm function
3. Add the case to the `runAlgorithm` switch statement
4. Update the select options

### Styling Changes
- Modify `App.css` for component-specific styles
- Update `index.css` for global styles
- Colors are defined in the `cellColors` object in `App.jsx`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by various pathfinding visualizers
- Built with modern web technologies
- Designed for educational purposes

## 🖥️ Live Demo

Check out the live demo: [Pathfinding Visualizer](https://cse-student-abhi.github.io/Path-Finder-Visualize/)

## 📸 Screenshots

![Pathfinding Visualizer Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=Pathfinding+Visualizer+Demo)

## 🚀 Deployment

### GitHub Pages
This project is configured for GitHub Pages deployment. The live demo is automatically deployed from the main branch.

### Local Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 📞 Support

If you have any questions or suggestions, please open an issue on GitHub or contact the maintainers.

## 📊 Project Status

![GitHub last commit](https://img.shields.io/github/last-commit/CSEStudentAbhi/Path-Finder-Visualize)
![GitHub issues](https://img.shields.io/github/issues/CSEStudentAbhi/Path-Finder-Visualize)
![GitHub pull requests](https://img.shields.io/github/issues-pr/CSEStudentAbhi/Path-Finder-Visualize)
![GitHub license](https://img.shields.io/github/license/CSEStudentAbhi/Path-Finder-Visualize)

---

**Happy Pathfinding! 🚀**
