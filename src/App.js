import React from 'react';
import './App.css';
import Sender from './pages/Sender';

function App() {
  return (
    <div className="app">
      <nav>
        <h1>Laser Scanner - Sender</h1>
      </nav>
      <div className="content">
        <Sender />
      </div>
    </div>
  );
}

export default App;
