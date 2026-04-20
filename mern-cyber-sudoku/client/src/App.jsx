import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Lab from './pages/Lab';
import Archive from './pages/Archive';
import './index.css';

function Layout({ children }) {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  return (
    <>
      <header className="header">
        <div className="logo-container">
          <div className="logo-circle"></div>
          <div className="logo-text">SUDOKU<span>.DAA</span></div>
        </div>
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--color-warm-cream)', textDecoration: 'none', fontWeight: 600 }}>The Lab</Link>
          <Link to="/archive" style={{ color: 'var(--color-warm-cream)', textDecoration: 'none', fontWeight: 600 }}>The Archive</Link>
          <button 
            onClick={() => setIsLightMode(!isLightMode)}
            style={{
              background: 'transparent',
              border: '1px solid var(--color-neon-pink)',
              color: 'var(--color-neon-pink)',
              padding: '5px 10px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {isLightMode ? 'Dark Mode' : 'Light Mode'}
          </button>
        </nav>
      </header>
      {children}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Lab />} />
          <Route path="/archive" element={<Archive />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
