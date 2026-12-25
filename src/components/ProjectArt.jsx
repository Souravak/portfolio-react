import { useRef } from 'react';

// Hand landmarks in the layout MediaPipe uses: wrist, then four joints per finger.
const POINTS = [
  [50, 104], [34, 92], [23, 78], [15, 66], [8, 56],
  [36, 58], [33, 39], [31, 26], [30, 14],
  [50, 54], [50, 33], [50, 19], [50, 6],
  [63, 58], [66, 39], [68, 26], [69, 14],
  [74, 66], [81, 52], [85, 42], [89, 32],
];
const BONES = [
  [0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [0, 17, 18, 19, 20], [5, 9, 13, 17],
];

function Hand() {
  const art = useRef(null);
  const follow = (e) => {
    const box = art.current.getBoundingClientRect();
    art.current.style.setProperty('--hx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    art.current.style.setProperty('--hy', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
    art.current.classList.add('following');
  };
  return (
    <div
      className="art art-hand"
      ref={art}
      aria-hidden="true"
      onPointerMove={follow}
      onPointerLeave={() => art.current.classList.remove('following')}
    >
      <svg className="hand" viewBox="0 0 100 112">
        {BONES.map((bone) => (
          <polyline key={bone.join()} points={bone.map((i) => POINTS[i].join()).join(' ')} />
        ))}
        {POINTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}
      </svg>
      <svg className="cursor" viewBox="0 0 24 24"><path d="M4 2l16 11-7 1.2L9.5 21z" /></svg>
    </div>
  );
}

function Plate() {
  return (
    <div className="art art-plate" aria-hidden="true">
      <div className="plate">
        {[...'KL00SR0211'].map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}
        <i className="scan" />
      </div>
    </div>
  );
}

function Channels() {
  return (
    <div className="art art-channels" aria-hidden="true">
      <div className="reel">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <svg key={i} viewBox="0 0 96 60"><rect width="96" height="60" rx="8" /><path d="M40 19l20 11-20 11z" /></svg>
        ))}
      </div>
    </div>
  );
}

const ART = { hand: Hand, plate: Plate, channels: Channels };

export default function ProjectArt({ name }) {
  const Art = ART[name];
  return <Art />;
}
