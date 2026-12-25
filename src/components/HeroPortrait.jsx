import { useEffect, useRef } from 'react';
import portrait from '../assets/portrait-1100.webp';
import portraitSmall from '../assets/portrait-640.webp';

const GAP = 22;

// Yellow panel of halftone dots that swell around the pointer and ripple on tap.
// The photo and panel shift by different amounts to give depth.
export default function HeroPortrait({ motion, onToggleMotion }) {
  const frame = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const el = frame.current;
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const pointer = { x: 0, y: 0, strength: 0, target: 0 };
    let ripples = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#dcb900';
      ctx.beginPath();
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          let r = 2.6 + Math.sin(x * 0.018 + y * 0.026 + now * 0.0012) * 1.5;
          if (pointer.strength > 0.01) {
            const d = Math.hypot(x - pointer.x, y - pointer.y);
            r += Math.max(0, 1 - d / 130) * 6 * pointer.strength;
          }
          for (const rip of ripples) {
            const age = (now - rip.t) / 1000;
            const d = Math.abs(Math.hypot(x - rip.x, y - rip.y) - age * 420);
            r += Math.max(0, 1 - d / 50) * 6 * Math.max(0, 1 - age / 1.4);
          }
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const loop = (now) => {
      pointer.strength += (pointer.target - pointer.strength) * 0.12;
      ripples = ripples.filter((r) => now - r.t < 1400);
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (motion && visible) raf = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = cv.clientWidth;
      height = cv.clientHeight;
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    });
    resize.observe(cv);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    seen.observe(cv);

    const locate = (e) => {
      const box = cv.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const move = (e) => {
      locate(e);
      pointer.target = 1;
      if (e.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    const leave = () => {
      pointer.target = 0;
      el.style.setProperty('--px', 0);
      el.style.setProperty('--py', 0);
    };
    const down = (e) => {
      locate(e);
      ripples = [...ripples.slice(-3), { x: pointer.x, y: pointer.y, t: performance.now() }];
    };
    if (motion) {
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('pointercancel', leave);
      el.addEventListener('pointerdown', down);
    }
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      leave();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointercancel', leave);
      el.removeEventListener('pointerdown', down);
    };
  }, [motion]);

  return (
    <div className="portrait-column">
      <div className="portrait" ref={frame}>
        <div className="portrait-panel"><canvas ref={canvas} aria-hidden="true" /></div>
        <div className="portrait-clip">
          <img
            src={portrait}
            srcSet={`${portraitSmall} 640w, ${portrait} 1100w`}
            sizes="(max-width: 700px) 92vw, (max-width: 1800px) 45vw, 800px"
            width="1100"
            height="966"
            alt="Sourav in a grey hoodie and black glasses, holding up a wristwatch"
            fetchPriority="high"
            draggable="false"
          />
        </div>
      </div>
      <button type="button" className="text-button" onClick={onToggleMotion}>
        {motion ? 'Pause motion' : 'Play motion'}
      </button>
    </div>
  );
}
