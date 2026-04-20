import React from 'react';

export default function ControlPanel({
  difficulty, setDifficulty, speed, setSpeed, onGenerate, onSolve, onInstantSolve, onClear, onSave, isRunning, canSave, statusText
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      <div className="control-group">
        <span className="control-label">Status</span>
        <div style={{ color: 'var(--color-neon-pink)', fontWeight: 'bold', fontSize: '1.2rem' }}>
          {statusText}
        </div>
      </div>

      <div className="control-group">
        <span className="control-label">Difficulty</span>
        <div className="difficulty-selector">
          {['Easy', 'Medium', 'Hard'].map(d => (
            <button 
              key={d}
              className={`difficulty-btn ${difficulty === d ? 'selected' : ''}`}
              onClick={() => setDifficulty(d)}
              disabled={isRunning}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <span className="control-label">Visualization Speed (Delay: {speed}ms)</span>
        <input 
          type="range" 
          min="0" max="200" step="5"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </div>

      <div className="control-group" style={{ gap: '15px', marginTop: '10px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="nocturn-btn" onClick={onGenerate} disabled={isRunning} style={{ flex: 1 }}>
            Generate
          </button>
          <button className="nocturn-btn" onClick={onClear} disabled={isRunning} style={{ flex: 1, borderColor: 'var(--color-red)', color: 'var(--color-red)' }}>
            Clear Board
          </button>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="nocturn-btn" onClick={onSolve} disabled={isRunning} style={{ flex: 1, padding: '10px 5px', fontSize: '12px' }}>
            Solve visually
          </button>
          <button className="nocturn-btn" onClick={onInstantSolve} disabled={isRunning} style={{ flex: 1, padding: '10px 5px', fontSize: '12px', borderColor: 'var(--color-warm-cream)', color: 'var(--color-warm-cream)' }}>
            Solve this
          </button>
        </div>
        {canSave && (
          <button className="nocturn-btn" onClick={onSave} disabled={isRunning} style={{ borderColor: 'var(--color-warm-cream)', color: 'var(--color-warm-cream)' }}>
            Save to Archive
          </button>
        )}
      </div>

    </div>
  );
}
