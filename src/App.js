import React from "react";
import NEODashboard from "./components/NEODashboard";
import "./App.css";

/**
 * Main App component - Entry point for the NASA NEO Dashboard application
 * Renders the title and the main dashboard component
 */
function App() {
  return (
    <div className="App">
      <h1>NASA Near-Earth Object Dashboard</h1>
      <NEODashboard />
    </div>
  );
} 

export default App;