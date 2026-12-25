import { useLayoutEffect, useState } from 'react';

const KEY = 'portfolio-motion';

function initialMotion() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved === 'on';
  } catch { /* storage blocked: fall through to the system setting */ }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Site-wide motion switch. CSS reads it from <html data-motion="on|off">.
export default function useMotion() {
  const [motion, setMotion] = useState(initialMotion);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
  }, [motion]);

  const toggle = () => {
    try { localStorage.setItem(KEY, motion ? 'off' : 'on'); } catch { /* not saved */ }
    setMotion(!motion);
  };
  return [motion, toggle];
}
