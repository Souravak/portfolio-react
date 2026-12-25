import { useEffect, useRef, useState } from 'react';
import { readBest, saveBest } from './best';

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I or O, they look like digits
const PATTERN = 'LLDDLLDDDD';
const pick = (set) => set[Math.floor(Math.random() * set.length)];
const makePlate = (level) =>
  [...PATTERN.slice(0, Math.min(3 + level, PATTERN.length))]
    .map((kind) => pick(kind === 'L' ? LETTERS : '0123456789'))
    .join('');
const spaced = (plate) => plate.replace(/[A-Z](?=\d)|\d(?=[A-Z])/g, '$& ');
const clean = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, '');

export default function PlateMemory() {
  const [phase, setPhase] = useState('ready'); // ready | show | type | over
  const [level, setLevel] = useState(1);
  const [plate, setPlate] = useState('');
  const [guess, setGuess] = useState('');
  const [best, setBest] = useState(() => readBest('plates'));
  const input = useRef(null);
  const stage = useRef(null);
  const readTime = Math.max(700, 1900 - level * 100);

  const show = (nextLevel) => {
    setLevel(nextLevel);
    setPlate(makePlate(nextLevel));
    setGuess('');
    setPhase('show');
  };

  useEffect(() => {
    if (phase === 'type') input.current?.focus({ preventScroll: true });
    if (phase !== 'show') return undefined;
    const id = setTimeout(() => setPhase('type'), readTime);
    return () => clearTimeout(id);
  }, [phase, plate, readTime]);

  const submit = (e) => {
    e.preventDefault();
    if (phase !== 'type' || !clean(guess)) return;
    if (clean(guess) !== plate) {
      setPhase('over');
      return;
    }
    if (level > best) {
      setBest(level);
      saveBest('plates', level);
    }
    show(level + 1);
  };

  const visible = phase === 'show' || phase === 'over';
  return (
    <div className="game">
      <div className="game-side">
        <h3>Plate reader</h3>
        <p>My parking project reads number plates with a camera. Now you try: a plate flashes up, then you type it from memory. Plates get longer and faster.</p>
        <dl className="score">
          <div><dt>Level</dt><dd>{level}</dd></div>
          <div><dt>Best</dt><dd>{best}</dd></div>
        </dl>
        <button type="button" className="button primary" onClick={() => { show(1); stage.current.scrollIntoView({ block: 'nearest' }); }} disabled={phase === 'show' || phase === 'type'}>
          {phase === 'over' ? 'Play again' : 'Start'}
        </button>
        <p role="status" className="game-note">
          {phase === 'over' && `Not quite. It was ${spaced(plate)}. You typed ${spaced(clean(guess))}.`}
        </p>
      </div>
      <div className="plate-stage" ref={stage}>
        <div className={`big-plate ${phase}`} key={plate}>
          {visible ? spaced(plate) : phase === 'type' ? '? ? ?' : 'KL 00'}
          {phase === 'show' && <i style={{ animationDuration: `${readTime}ms` }} />}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="plate-guess">Type the plate</label>
          <div className="plate-entry">
            <input
              id="plate-guess"
              ref={input}
              value={guess}
              onChange={(e) => setGuess(e.target.value.toUpperCase())}
              readOnly={phase !== 'type'}
              maxLength={14}
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck="false"
            />
            <button className="button" type="submit" disabled={phase !== 'type'}>Check</button>
          </div>
        </form>
      </div>
    </div>
  );
}
