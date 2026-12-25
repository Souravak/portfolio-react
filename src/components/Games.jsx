import { useState } from 'react';
import BugSquash from '../games/BugSquash';
import PlateMemory from '../games/PlateMemory';
import StackMatch from '../games/StackMatch';

const GAMES = [
  ['Bug squash', BugSquash],
  ['Plate reader', PlateMemory],
  ['Stack match', StackMatch],
];

export default function Games() {
  const [current, setCurrent] = useState(0);
  const Game = GAMES[current][1];
  return (
    <section id="games" className="wrap">
      <h2>Take a break</h2>
      <p className="section-intro">Three quick games, built into this page.</p>
      <div className="game-picker" role="group" aria-label="Choose a game">
        {GAMES.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>{name}</button>
        ))}
      </div>
      <Game />
    </section>
  );
}
