import React from "react";
import JoinPage from "./pages/JoinPage.jsx";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import GamePage from "./pages/GamePage.jsx";

function App() {
  return (
    <div>
      
    <Router>
      <Routes>
        <Route path="/" element={<JoinPage />} />
        <Route path="/game" element={<GamePage />} />
      </Routes>
    </Router>
    
    </div>
  );
}

export default App;

