// -----------------------------------------------
// MAIN ENTRY POINT OF THE REACT APPLICATION
// This file mounts the root React component (App)
// into the HTML page and applies global configurations.
// -----------------------------------------------


import { StrictMode } from 'react'   // Enables React's Strict Mode to highlight potential issues
import { createRoot } from 'react-dom/client'  // Used to create and render the React root efficiently (React 18+)
import App from './App.jsx'  // Main App component that holds the rest of the UI
import "./App.css";          // Global CSS styles for the application



// -----------------------------------------------
// Render the React application into the DOM
// - Looks for the <div id="root"></div> in index.html
// - Wraps <App /> in <StrictMode> for better debugging
// -----------------------------------------------

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
