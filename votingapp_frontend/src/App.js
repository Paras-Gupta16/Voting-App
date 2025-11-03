import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Poll from './pages/Poll';
import Results from './pages/Results';
import Candidates from './pages/Candidates';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main style={{minHeight: 'calc(100vh - 64px)', background: '#0b0f1a'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/poll" element={<Poll />} />
          <Route path="/results" element={<Results />} />
          <Route path="/candidates" element={<Candidates />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
