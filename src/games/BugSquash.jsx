import { useEffect, useRef, useState } from 'react';
import { readBest, saveBest } from './best';

const ROUND_SECONDS = 30;

function Bug() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M12 16l-7-5M10 26H3M12 34l-7 6M36 16l7-5M38 26h7M36 34l7 6M19 10l-4-6M29 10l4-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="24" cy="13" r="7" />
      <ellipse cx="24" cy="29" rx="13" ry="15" />
      <path d="M24 16v27" stroke="var(--accent)" strokeWidth="2.5" />
    </svg>
  );
}

export default function BugSquash() {
  const [phase, setPhase] = useState('ready'); // ready | playing | over
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(ROUND_SECONDS);
  const [target, setTarget] = useState(null); // { cell, kind: 'bug' | 'feature' }
  const [hit, setHit] = useState(null); // { cell, good }
  const [best, setBest] = useState(() => readBest('bugs'));
  const board = useRef(null);

  const start = () => {
    setScore(0);
    setLeft(ROUND_SECONDS);
    setTarget(null);
    setHit(null);
    setPhase('playing');
    board.current.focus({ preventScroll: true });
    board.current.scrollIntoView({ block: 'nearest' });
  };

  // Countdown
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const end = Date.now() + ROUND_SECONDS * 1000;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        setTarget(null);
        setPhase('over');
      }
    }, 200);
    return () => clearInterval(id);
  }, [phase]);

  // Show something, then move it if it isn't tapped. Speeds up with the score.
  useEffect(() => {
    if (phase !== 'playing') return undefined;
    const delay = target ? Math.max(520, 1150 - score * 25) : 180;
    const id = setTimeout(() => {
      setTarget((prev) => {
        if (prev) return null;
        return { cell: Math.floor(Math.random() * 9), kind: Math.random() < 0.22 ? 'feature' : 'bug' };
      });
    }, delay);
    return () => clearTimeout(id);
  }, [phase, target, score]);

  useEffect(() => {
    if (phase === 'over' && score > best) {
      setBest(score);
      saveBest('bugs', score);
    }
  }, [phase, score, best]);

  const press = (cell) => {
    if (phase !== 'playing' || !target || target.cell !== cell) return;
    const good = target.kind === 'bug';
    setScore((s) => Math.max(0, s + (good ? 1 : -2)));
    setHit({ cell, good, id: Date.now() });
    setTarget(null);
  };

  const onKeyDown = (e) => {
    if (/^[1-9]$/.test(e.key)) press(Number(e.key) - 1);
  };

  return (
    <div className="game">
      <div className="game-side">
        <h3>Bug squash</h3>
        <p>Hit the bugs before they hide. Leave the finished features alone: each one you hit costs 2 points. On a keyboard, use keys 1 to 9.</p>
        <dl className="score">
          <div><dt>Score</dt><dd>{score}</dd></div>
          <div><dt>Time</dt><dd>{left}s</dd></div>
          <div><dt>Best</dt><dd>{best}</dd></div>
        </dl>
        <button type="button" className="button primary" onClick={start} disabled={phase === 'playing'}>
          {phase === 'over' ? 'Play again' : 'Start'}
        </button>
        <p role="status" className="game-note">{phase === 'over' && `Time's up. You scored ${score}.`}</p>
      </div>
      <div className="bug-board" ref={board} tabIndex={-1} onKeyDown={onKeyDown}>
        {Array.from({ length: 9 }, (_, cell) => {
          const here = target?.cell === cell ? target.kind : null;
          return (
            <button
              key={cell}
              type="button"
              className="bug-cell"
              aria-label={`Square ${cell + 1}${here ? `: ${here}` : ''}`}
              onPointerDown={() => press(cell)}
              onClick={(e) => e.detail === 0 && press(cell)}
            >
              {(here === 'bug' || (phase === 'ready' && cell === 4)) && <span className="pop bug"><Bug /></span>}
              {here === 'feature' && <span className="pop feature">Feature</span>}
              {hit?.cell === cell && !here && (
                <span key={hit.id} className={`splat ${hit.good ? 'good' : 'bad'}`}>{hit.good ? '+1' : '−2'}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
