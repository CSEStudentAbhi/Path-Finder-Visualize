import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

// Grid cell types
const CellType = {
  EMPTY: 0,
  WALL: 1,
  START: 2,
  END: 3,
  VISITED: 4,
  PATH: 5,
  FRONTIER: 6
};

// Algorithm types
const Algorithm = {
  DIJKSTRA: 'Dijkstra',
  BFS: 'BFS',
  DFS: 'DFS',
  ASTAR: 'A*'
};

// Colors for different cell types
const cellColors = {
  [CellType.EMPTY]: '#ffffff',
  [CellType.WALL]: '#2c3e50',
  [CellType.START]: '#e74c3c',
  [CellType.END]: '#27ae60',
  [CellType.VISITED]: '#3498db',
  [CellType.PATH]: '#f39c12',
  [CellType.FRONTIER]: '#9b59b6'
};

const App = () => {
  const [grid, setGrid] = useState([]);
  const [start, setStart] = useState({ row: 5, col: 5 });
  const [end, setEnd] = useState({ row: 15, col: 15 });
  const [isRunning, setIsRunning] = useState(false);
  const [currentAlgorithm, setCurrentAlgorithm] = useState(Algorithm.DIJKSTRA);
  const [gridSize, setGridSize] = useState(25);
  const [speed, setSpeed] = useState(50);

  // Initialize grid
  useEffect(() => {
    initializeGrid();
  }, [gridSize]);

  const initializeGrid = () => {
    const newGrid = [];
    for (let row = 0; row < gridSize; row++) {
      const currentRow = [];
      for (let col = 0; col < gridSize; col++) {
        currentRow.push(CellType.EMPTY);
      }
      newGrid.push(currentRow);
    }
    setGrid(newGrid);
  };

  // Clear grid
  const clearGrid = () => {
    const newGrid = grid.map(row => 
      row.map(cell => 
        cell === CellType.WALL ? CellType.WALL : CellType.EMPTY
      )
    );
    setGrid(newGrid);
  };

  // Clear path
  const clearPath = () => {
    const newGrid = grid.map(row => 
      row.map(cell => 
        [CellType.VISITED, CellType.PATH, CellType.FRONTIER].includes(cell) 
          ? CellType.EMPTY 
          : cell
      )
    );
    setGrid(newGrid);
  };

  // Handle cell click
  const handleCellClick = (row, col) => {
    if (isRunning) return;
    
    const newGrid = [...grid];
    const currentCell = newGrid[row][col];
    
    if (currentCell === CellType.START) {
      setStart({ row, col });
    } else if (currentCell === CellType.END) {
      setEnd({ row, col });
    } else if (currentCell === CellType.WALL) {
      newGrid[row][col] = CellType.EMPTY;
    } else {
      newGrid[row][col] = CellType.WALL;
    }
    
    setGrid(newGrid);
  };

  // Handle start/end placement
  const handleStartEndClick = (type) => {
    if (isRunning) return;
    
    const handleCellClick = (row, col) => {
      const newGrid = [...grid];
      if (type === 'start') {
        newGrid[start.row][start.col] = CellType.EMPTY;
        newGrid[row][col] = CellType.START;
        setStart({ row, col });
      } else {
        newGrid[end.row][end.col] = CellType.EMPTY;
        newGrid[row][col] = CellType.END;
        setEnd({ row, col });
      }
      setGrid(newGrid);
    };
    
    // Add event listeners to all cells
    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
      cell.addEventListener('click', () => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        handleCellClick(row, col);
      });
    });
  };

  // Sleep function for visualization
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Heuristic function for A*
  const heuristic = (a, b) => {
    return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
  };

  // Get neighbors
  const getNeighbors = (row, col) => {
    const neighbors = [];
    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1] // up, down, left, right
    ];
    
    for (const [dr, dc] of directions) {
      const newRow = row + dr;
      const newCol = col + dc;
      
      if (newRow >= 0 && newRow < gridSize && 
          newCol >= 0 && newCol < gridSize && 
          grid[newRow][newCol] !== CellType.WALL) {
        neighbors.push({ row: newRow, col: newCol });
      }
    }
    
    return neighbors;
  };

  // Dijkstra's Algorithm
  const dijkstra = async () => {
    const distances = Array(gridSize).fill().map(() => Array(gridSize).fill(Infinity));
    const previous = Array(gridSize).fill().map(() => Array(gridSize).fill(null));
    const visited = new Set();
    
    distances[start.row][start.col] = 0;
    const queue = [{ row: start.row, col: start.col, distance: 0 }];
    
    while (queue.length > 0) {
      queue.sort((a, b) => a.distance - b.distance);
      const current = queue.shift();
      
      if (visited.has(`${current.row},${current.col}`)) continue;
      visited.add(`${current.row},${current.col}`);
      
      if (current.row === end.row && current.col === end.col) {
        await reconstructPath(previous);
        return;
      }
      
      // Update grid to show visited cell
      setGrid(prev => {
        const newGrid = [...prev];
        if (newGrid[current.row][current.col] === CellType.EMPTY) {
          newGrid[current.row][current.col] = CellType.VISITED;
        }
        return newGrid;
      });
      
      await sleep(speed);
      
      const neighbors = getNeighbors(current.row, current.col);
      for (const neighbor of neighbors) {
        if (visited.has(`${neighbor.row},${neighbor.col}`)) continue;
        
        const newDistance = current.distance + 1;
        if (newDistance < distances[neighbor.row][neighbor.col]) {
          distances[neighbor.row][neighbor.col] = newDistance;
          previous[neighbor.row][neighbor.col] = { row: current.row, col: current.col };
          queue.push({ row: neighbor.row, col: neighbor.col, distance: newDistance });
          
          // Show frontier
          setGrid(prev => {
            const newGrid = [...prev];
            if (newGrid[neighbor.row][neighbor.col] === CellType.EMPTY) {
              newGrid[neighbor.row][neighbor.col] = CellType.FRONTIER;
            }
            return newGrid;
          });
        }
      }
    }
  };

  // Breadth-First Search
  const bfs = async () => {
    const queue = [{ row: start.row, col: start.col }];
    const visited = new Set();
    const previous = Array(gridSize).fill().map(() => Array(gridSize).fill(null));
    
    visited.add(`${start.row},${start.col}`);
    
    while (queue.length > 0) {
      const current = queue.shift();
      
      if (current.row === end.row && current.col === end.col) {
        await reconstructPath(previous);
        return;
      }
      
      // Update grid to show visited cell
      setGrid(prev => {
        const newGrid = [...prev];
        if (newGrid[current.row][current.col] === CellType.EMPTY) {
          newGrid[current.row][current.col] = CellType.VISITED;
        }
        return newGrid;
      });
      
      await sleep(speed);
      
      const neighbors = getNeighbors(current.row, current.col);
      for (const neighbor of neighbors) {
        if (visited.has(`${neighbor.row},${neighbor.col}`)) continue;
        
        visited.add(`${neighbor.row},${neighbor.col}`);
        previous[neighbor.row][neighbor.col] = { row: current.row, col: current.col };
        queue.push(neighbor);
        
        // Show frontier
        setGrid(prev => {
          const newGrid = [...prev];
          if (newGrid[neighbor.row][neighbor.col] === CellType.EMPTY) {
            newGrid[neighbor.row][neighbor.col] = CellType.FRONTIER;
          }
          return newGrid;
        });
      }
    }
  };

  // Depth-First Search
  const dfs = async () => {
    const stack = [{ row: start.row, col: start.col }];
    const visited = new Set();
    const previous = Array(gridSize).fill().map(() => Array(gridSize).fill(null));
    
    visited.add(`${start.row},${start.col}`);
    
    while (stack.length > 0) {
      const current = stack.pop();
      
      if (current.row === end.row && current.col === end.col) {
        await reconstructPath(previous);
        return;
      }
      
      // Update grid to show visited cell
      setGrid(prev => {
        const newGrid = [...prev];
        if (newGrid[current.row][current.col] === CellType.EMPTY) {
          newGrid[current.row][current.col] = CellType.VISITED;
        }
        return newGrid;
      });
      
      await sleep(speed);
      
      const neighbors = getNeighbors(current.row, current.col);
      for (const neighbor of neighbors) {
        if (visited.has(`${neighbor.row},${neighbor.col}`)) continue;
        
        visited.add(`${neighbor.row},${neighbor.col}`);
        previous[neighbor.row][neighbor.col] = { row: current.row, col: current.col };
        stack.push(neighbor);
        
        // Show frontier
        setGrid(prev => {
          const newGrid = [...prev];
          if (newGrid[neighbor.row][neighbor.col] === CellType.EMPTY) {
            newGrid[neighbor.row][neighbor.col] = CellType.FRONTIER;
          }
          return newGrid;
        });
      }
    }
  };

  // A* Algorithm
  const astar = async () => {
    const openSet = [{ row: start.row, col: start.col, f: 0, g: 0 }];
    const closedSet = new Set();
    const previous = Array(gridSize).fill().map(() => Array(gridSize).fill(null));
    const gScore = Array(gridSize).fill().map(() => Array(gridSize).fill(Infinity));
    const fScore = Array(gridSize).fill().map(() => Array(gridSize).fill(Infinity));
    
    gScore[start.row][start.col] = 0;
    fScore[start.row][start.col] = heuristic(start, end);
    
    while (openSet.length > 0) {
      openSet.sort((a, b) => a.f - b.f);
      const current = openSet.shift();
      
      if (current.row === end.row && current.col === end.col) {
        await reconstructPath(previous);
        return;
      }
      
      closedSet.add(`${current.row},${current.col}`);
      
      // Update grid to show visited cell
      setGrid(prev => {
        const newGrid = [...prev];
        if (newGrid[current.row][current.col] === CellType.EMPTY) {
          newGrid[current.row][current.col] = CellType.VISITED;
        }
        return newGrid;
      });
      
      await sleep(speed);
      
      const neighbors = getNeighbors(current.row, current.col);
      for (const neighbor of neighbors) {
        if (closedSet.has(`${neighbor.row},${neighbor.col}`)) continue;
        
        const tentativeGScore = gScore[current.row][current.col] + 1;
        
        if (tentativeGScore < gScore[neighbor.row][neighbor.col]) {
          previous[neighbor.row][neighbor.col] = { row: current.row, col: current.col };
          gScore[neighbor.row][neighbor.col] = tentativeGScore;
          fScore[neighbor.row][neighbor.col] = tentativeGScore + heuristic(neighbor, end);
          
          const neighborNode = { 
            row: neighbor.row, 
            col: neighbor.col, 
            f: fScore[neighbor.row][neighbor.col], 
            g: tentativeGScore 
          };
          
          if (!openSet.find(node => node.row === neighbor.row && node.col === neighbor.col)) {
            openSet.push(neighborNode);
            
            // Show frontier
            setGrid(prev => {
              const newGrid = [...prev];
              if (newGrid[neighbor.row][neighbor.col] === CellType.EMPTY) {
                newGrid[neighbor.row][neighbor.col] = CellType.FRONTIER;
              }
              return newGrid;
            });
          }
        }
      }
    }
  };

  // Reconstruct path
  const reconstructPath = async (previous) => {
    const path = [];
    let current = { row: end.row, col: end.col };
    
    while (current && (current.row !== start.row || current.col !== start.col)) {
      path.unshift(current);
      current = previous[current.row][current.col];
    }
    
    // Animate path
    for (const cell of path) {
      setGrid(prev => {
        const newGrid = [...prev];
        newGrid[cell.row][cell.col] = CellType.PATH;
        return newGrid;
      });
      await sleep(speed / 2);
    }
  };

  // Run algorithm
  const runAlgorithm = async () => {
    if (isRunning) return;
    
    setIsRunning(true);
    clearPath();
    
    try {
      switch (currentAlgorithm) {
        case Algorithm.DIJKSTRA:
          await dijkstra();
          break;
        case Algorithm.BFS:
          await bfs();
          break;
        case Algorithm.DFS:
          await dfs();
          break;
        case Algorithm.ASTAR:
          await astar();
          break;
        default:
          break;
      }
    } catch (error) {
      console.error('Algorithm error:', error);
    } finally {
      setIsRunning(false);
    }
  };

  // Generate random maze
  const generateMaze = () => {
    if (isRunning) return;
    
    const newGrid = Array(gridSize).fill().map(() => Array(gridSize).fill(CellType.EMPTY));
    
    // Add random walls
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        if (Math.random() < 0.3 && 
            (row !== start.row || col !== start.col) && 
            (row !== end.row || col !== end.col)) {
          newGrid[row][col] = CellType.WALL;
        }
      }
    }
    
    // Ensure start and end are clear
    newGrid[start.row][start.col] = CellType.START;
    newGrid[end.row][end.col] = CellType.END;
    
    setGrid(newGrid);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Pathfinding Visualizer</h1>
        <p>Visualize different pathfinding algorithms in action</p>
      </header>
      
      <div className="controls">
        <div className="control-group">
          <label>Algorithm:</label>
          <select 
            value={currentAlgorithm} 
            onChange={(e) => setCurrentAlgorithm(e.target.value)}
            disabled={isRunning}
          >
            <option value={Algorithm.DIJKSTRA}>Dijkstra's Algorithm</option>
            <option value={Algorithm.BFS}>Breadth-First Search</option>
            <option value={Algorithm.DFS}>Depth-First Search</option>
            <option value={Algorithm.ASTAR}>A* Algorithm</option>
          </select>
        </div>
        
        <div className="control-group">
          <label>Speed:</label>
          <input
            type="range"
            min="10"
            max="200"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            disabled={isRunning}
          />
          <span>{speed}ms</span>
        </div>
        
        <div className="control-group">
          <label>Grid Size:</label>
          <select 
            value={gridSize} 
            onChange={(e) => setGridSize(parseInt(e.target.value))}
            disabled={isRunning}
          >
            <option value={15}>15x15</option>
            <option value={25}>25x25</option>
            <option value={35}>35x35</option>
          </select>
        </div>
        
        <div className="button-group">
          <button 
            className="btn btn-primary" 
            onClick={runAlgorithm}
            disabled={isRunning}
          >
            {isRunning ? 'Running...' : 'Start'}
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={clearPath}
            disabled={isRunning}
          >
            Clear Path
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={clearGrid}
            disabled={isRunning}
          >
            Clear All
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={generateMaze}
            disabled={isRunning}
          >
            Generate Maze
          </button>
        </div>
      </div>
      
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.START] }}></div>
          <span>Start</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.END] }}></div>
          <span>End</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.WALL] }}></div>
          <span>Wall</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.VISITED] }}></div>
          <span>Visited</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.PATH] }}></div>
          <span>Path</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: cellColors[CellType.FRONTIER] }}></div>
          <span>Frontier</span>
        </div>
      </div>
      
      <div className="grid-container">
        <div className="grid">
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="grid-row">
              {row.map((cell, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className="grid-cell"
                  data-row={rowIndex}
                  data-col={colIndex}
                  style={{
                    backgroundColor: cellColors[cell],
                    border: '1px solid #ddd'
                  }}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <div className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>Click on cells to create/remove walls</li>
          <li>Choose an algorithm and click "Start" to visualize</li>
          <li>Use "Generate Maze" to create a random maze</li>
          <li>Adjust speed to control visualization speed</li>
        </ul>
      </div>
    </div>
  );
};

export default App;
