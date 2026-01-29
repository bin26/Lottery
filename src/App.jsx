import { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import InputSection from './components/InputSection';
import WinnerDisplay from './components/WinnerDisplay';
import HistoryList from './components/HistoryList';

import './App.css';

function App() {
  const [status, setStatus] = useState('idle'); // idle, drawing, finished
  const [pool, setPool] = useState([]);
  const [winners, setWinners] = useState([]);
  const [currentWinner, setCurrentWinner] = useState(null);
  const [targetCount, setTargetCount] = useState(0);
  const [currentPrize, setCurrentPrize] = useState('');

  const fireConfetti = useCallback(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ['#8b5cf6', '#fbbf24', '#ef4444', '#22c55e', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Also a big burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors
    });
  }, []);

  const [history, setHistory] = useState([]);

  // ... (fireConfetti)

  const handleStart = (names, count, prizeName) => {
    setPool(names);
    setTargetCount(count);
    setCurrentPrize(prizeName);
    setWinners([]);
    setCurrentWinner(null);
    setStatus('drawing');
  };

  const handleRestart = () => {
    setStatus('idle');
    setWinners([]);
    setCurrentWinner(null);
    setPool([]); // Clear pool for fresh start
    setHistory([]);
  };

  const handleContinue = () => {
    // Add current round to history
    setHistory(prev => [
      ...prev,
      { prize: currentPrize || `第 ${prev.length + 1} 輪`, names: winners }
    ]);

    setStatus('idle');
    setWinners([]);
    setCurrentWinner(null);
    setCurrentPrize('');
    // Pool is preserved
  };

  useEffect(() => {
    if (status === 'drawing') {
      let timer;

      // Continue drawing if we need more winners AND have people in the pool
      if (winners.length < targetCount && pool.length > 0) {
        timer = setTimeout(() => {
          const randomIndex = Math.floor(Math.random() * pool.length);
          const winner = pool[randomIndex];

          setWinners(prev => [...prev, winner]);

          // Remove by value to be safer than index dependent on closure state mixing
          setPool(prev => {
            const idx = prev.indexOf(winner);
            if (idx > -1) {
              const newPool = [...prev];
              newPool.splice(idx, 1);
              return newPool;
            }
            return prev;
          });

          setCurrentWinner(winner);
          fireConfetti();

        }, 3000);
      } else {
        // Determine why we stopped (target reached OR pool empty)
        // Wait 3 seconds to let the last winner's "card" be seen, then finish
        timer = setTimeout(() => {
          setStatus('finished');
          // Final big celebration
          setTimeout(fireConfetti, 500);
        }, 3000);
      }

      return () => clearTimeout(timer);
    }
  }, [status, winners.length, targetCount, pool, fireConfetti]);

  return (
    <div className="app-container">
      {status === 'idle' && (
        <InputSection onStart={handleStart} initialNames={pool} />
      )}

      {(status === 'drawing' || status === 'finished') && (
        <WinnerDisplay
          winners={winners}
          currentWinner={currentWinner}
          isFinished={status === 'finished'}
          onRestart={handleRestart}
          onContinue={handleContinue}
          totalWinners={targetCount}
          prizeName={currentPrize}
        />
      )}

      {/* Show history if we have any, and we are not in drawing animation (or maybe always show?) */}
      {/* To avoid clutter, detailed history might be better shown when idle or finished */}
      {(status === 'idle' || status === 'finished') && (
        <HistoryList history={history} />
      )}
    </div>
  );
}

export default App;
