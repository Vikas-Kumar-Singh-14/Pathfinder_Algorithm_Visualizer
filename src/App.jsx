import { useState } from "react";
import PathfindingApp from "./modules/pathfinding/App";
import SortingApp from "./modules/sorting/SortingApp";
import "./app.css";

function App() {
  const [activeVisualizer, setActiveVisualizer] = useState("pathfinding");

  return (
    <main className="app-shell">
      <nav className="module-nav" aria-label="Visualizer selection">
        <button
          type="button"
          className={activeVisualizer === "pathfinding" ? "active" : ""}
          aria-pressed={activeVisualizer === "pathfinding"}
          onClick={() => setActiveVisualizer("pathfinding")}
        >
          Pathfinding Visualizer
        </button>
        <button
          type="button"
          className={activeVisualizer === "sorting" ? "active" : ""}
          aria-pressed={activeVisualizer === "sorting"}
          onClick={() => setActiveVisualizer("sorting")}
        >
          Sorting Visualizer
        </button>
      </nav>
      {activeVisualizer === "pathfinding" ? <PathfindingApp /> : <SortingApp />}
    </main>
  );
}

export default App;
