import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import SudokuGrid from '../components/SudokuGrid';
import ControlPanel from '../components/ControlPanel';

const EMPTY_BOARD = Array(9).fill(null).map(() => Array(9).fill(0));

export default function Lab() {
  const location = useLocation();
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [initialBoard, setInitialBoard] = useState(EMPTY_BOARD);
  const [currentCell, setCurrentCell] = useState(undefined);
  const [conflictCell, setConflictCell] = useState(undefined);
  
  const [difficulty, setDifficulty] = useState('Medium');
  const [speed, setSpeed] = useState(50);
  const [isRunning, setIsRunning] = useState(false);
  const [statusText, setStatusText] = useState('Idle');
  
  const workerRef = useRef(null);

  useEffect(() => {
    // Check if we arrived from Archive with a puzzle to load
    if (location.state && location.state.problem_grid) {
      try {
        const loadedBoard = JSON.parse(location.state.problem_grid);
        setBoard(loadedBoard);
        setInitialBoard(loadedBoard);
        setStatusText('Puzzle Loaded from Archive!');
      } catch (e) {
        console.error("Failed to parse loaded board", e);
      }
      
      // Clear location state so a refresh doesn't keep reloading it unnecessarily 
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  useEffect(() => {
    // Initialize Web Worker
    workerRef.current = new Worker(new URL('../workers/sudokuWorker.js', import.meta.url), { type: 'module' });
    
    workerRef.current.onmessage = (e) => {
      const { type, payload } = e.data;
      if (type === 'STATE_UPDATE') {
        if (payload.board) setBoard(payload.board);
        setCurrentCell(payload.currentCell);
        setConflictCell(payload.conflictCell);
      } else if (type === 'DONE') {
        if (payload.board) {
          setBoard(payload.board);
          if (payload.solutionBoard) {
            setInitialBoard(payload.board); // Save starting state
          }
        }
        setCurrentCell(undefined);
        setConflictCell(undefined);
        setIsRunning(false);
        setStatusText('Done!');
      } else if (type === 'ERROR') {
        setStatusText(`Error: ${payload}`);
        setIsRunning(false);
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (workerRef.current) {
      workerRef.current.postMessage({ action: 'SET_SPEED', payload: { speed } });
    }
  }, [speed]);

  const handleGenerate = () => {
    if (!workerRef.current || isRunning) return;
    setIsRunning(true);
    setStatusText(`Generating ${difficulty} Puzzle...`);
    setCurrentCell(undefined);
    setConflictCell(undefined);
    setInitialBoard(EMPTY_BOARD);
    workerRef.current.postMessage({ action: 'GENERATE', payload: { difficulty } });
  };

  const handleSolve = () => {
    if (!workerRef.current || isRunning) return;
    setIsRunning(true);
    setStatusText('Solving with Backtracking...');
    workerRef.current.postMessage({ action: 'SOLVE', payload: { board } });
  };

  const handleInstantSolve = () => {
    if (!workerRef.current || isRunning) return;
    setIsRunning(true);
    setStatusText('Solving Instantly...');
    workerRef.current.postMessage({ action: 'INSTANT_SOLVE', payload: { board } });
  };

  const handleClear = () => {
    if (isRunning) return;
    setBoard(EMPTY_BOARD);
    setInitialBoard(EMPTY_BOARD);
    setCurrentCell(undefined);
    setConflictCell(undefined);
    setStatusText('Board Cleared. Enter custom puzzle to solve!');
  };

  const handleCellChange = (r, c, val) => {
    if (isRunning) return;
    const newBoard = [...board];
    newBoard[r] = [...newBoard[r]];
    newBoard[r][c] = val;
    setBoard(newBoard);
  };

  const handleSave = async () => {
    if (isRunning) return;
    setStatusText('Saving...');
    try {
      const emptyBoxes = board.flat().filter(x => x === 0).length;
      const res = await fetch('http://localhost:5000/api/puzzles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: crypto.randomUUID(),
          difficulty,
          problem_grid: JSON.stringify(initialBoard),
          solution_grid: JSON.stringify(board), 
          empty_boxes: emptyBoxes
        })
      });
      if (res.ok) {
        setStatusText('Saved to Archive!');
      } else {
        setStatusText('Failed to save.');
      }
    } catch (e) {
      setStatusText('Failed to save.');
    }
  };

  const canSave = initialBoard !== EMPTY_BOARD && !isRunning;

  return (
    <main className="main-layout">
      <div className="sidebar">
        <ControlPanel 
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          speed={speed}
          setSpeed={setSpeed}
          onGenerate={handleGenerate}
          onSolve={handleSolve}
          onInstantSolve={handleInstantSolve}
          onClear={handleClear}
          onSave={handleSave}
          isRunning={isRunning}
          canSave={canSave}
          statusText={statusText}
        />
        
        <div className="control-group" style={{ marginTop: 'auto' }}>
          {/* stats removed as requested previously */}
        </div>
      </div>
      
      <div className="center-stage">
        <SudokuGrid 
          board={board} 
          initialBoard={initialBoard}
          currentCell={currentCell}
          conflictCell={conflictCell}
          onCellChange={handleCellChange}
        />
      </div>
    </main>
  );
}
