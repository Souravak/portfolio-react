import { useEffect, useState } from 'react';
import { readBest, saveBest } from './best';

const STACK = [
  ['React', '#61dafb'], ['Django', '#5fd3a0'], ['Python', '#ffd95c'],
  ['MongoDB', '#8fe06a'], ['Firebase', '#ffab5e'], ['Azure', '#8ab8ff'],
];

function deal() {
  const cards = [...STACK, ...STACK].map(([name, color], id) => ({ id, name, color }));
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function StackMatch() {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState([]); // indexes of the one or two face-up cards
  const [found, setFound] = useState([]); // matched names
  const [moves, setMoves] = useState(0);
  const [best, setBest] = useState(() => readBest('stack'));
  const won = found.length === STACK.length;

  const flip = (index) => {
    if (open.length === 2 || open.includes(index) || found.includes(cards[index].name)) return;
    if (open.length === 0) {
      setOpen([index]);
      return;
    }
    const total = moves + 1;
    setMoves(total);
    if (cards[open[0]].name !== cards[index].name) {
      setOpen([open[0], index]);
      return;
    }
    setOpen([]);
    setFound([...found, cards[index].name]);
    if (found.length + 1 === STACK.length && (!best || total < best)) {
      setBest(total);
      saveBest('stack', total);
    }
  };

  // Turn a wrong pair back over after a moment.
  useEffect(() => {
    if (open.length < 2) return undefined;
    const id = setTimeout(() => setOpen([]), 850);
    return () => clearTimeout(id);
  }, [open]);

  const restart = () => {
    setCards(deal());
    setOpen([]);
    setFound([]);
    setMoves(0);
  };

  return (
    <div className="game">
      <div className="game-side">
        <h3>Stack match</h3>
        <p>Turn over two cards at a time and pair up the tools I work with, in as few moves as you can.</p>
        <dl className="score">
          <div><dt>Moves</dt><dd>{moves}</dd></div>
          <div><dt>Pairs</dt><dd>{found.length}/{STACK.length}</dd></div>
          <div><dt>Best</dt><dd>{best || 'None'}</dd></div>
        </dl>
        <button type="button" className={`button ${won ? 'primary' : ''}`} onClick={restart}>
          {won ? 'Play again' : 'Shuffle'}
        </button>
        <p role="status" className="game-note">{won && `All matched in ${moves} moves.`}</p>
      </div>
      <div className="card-grid">
        {cards.map((card, i) => {
          const matched = found.includes(card.name);
          const up = matched || open.includes(i);
          return (
            <button
              key={card.id}
              type="button"
              className={`card ${up ? 'up' : ''} ${matched ? 'matched' : ''}`}
              aria-label={`Card ${i + 1}: ${up ? card.name : 'face down'}${matched ? ', matched' : ''}`}
              onClick={() => flip(i)}
            >
              <span className="card-inner">
                <span className="card-back" />
                <span className="card-face" style={{ '--card': card.color }}>{up && card.name}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
