import { useEffect, useState } from 'react';
import { homeServer } from '../data';

const START = { CPU: 18, RAM: 42, Storage: 57, Temp: 46 };

// Sample readings that drift like the real dashboard does.
function Readings({ motion }) {
  const [values, setValues] = useState(START);
  useEffect(() => {
    if (!motion) return undefined;
    const id = setInterval(() => {
      setValues((v) => ({
        CPU: Math.round(12 + Math.random() * 45),
        RAM: Math.min(60, Math.max(35, v.RAM + Math.round(Math.random() * 6 - 3))),
        Storage: v.Storage,
        Temp: Math.min(55, Math.max(42, v.Temp + Math.round(Math.random() * 4 - 2))),
      }));
    }, 1600);
    return () => clearInterval(id);
  }, [motion]);
  return (
    <div className="readings">
      {Object.entries(values).map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          <i><b style={{ transform: `scaleX(${value / 100})` }} /></i>
          <span>{value}{name === 'Temp' ? '°C' : '%'}</span>
        </div>
      ))}
      <small>Sample readings</small>
    </div>
  );
}

const SCREENS = {
  tunnel: () => <><strong>Tunnel up</strong><span>0 ports open</span></>,
  signin: () => <><strong>Signed in</strong><span>Second factor passed</span></>,
  dashboard: Readings,
  sleep: () => <span className="snooze"><b>z</b><b>z</b><b>z</b></span>,
  email: () => <><strong>Good morning</strong><span>Today's quote is on its way</span></>,
};

export default function HomeServer({ motion }) {
  const [scene, setScene] = useState(homeServer.features[0].scene);
  const feature = homeServer.features.find((f) => f.scene === scene);
  const Screen = SCREENS[scene];

  return (
    <article className="server">
      <div className="server-copy">
        <h3>{homeServer.title}</h3>
        <p className="role">{homeServer.subtitle}</p>
        <p>{homeServer.text}</p>
        <p className="tech">{homeServer.tech.join(', ')}</p>
        <a href={homeServer.link.href} target="_blank" rel="noreferrer">{homeServer.link.label}</a>
      </div>

      <div className="server-demo">
        <div className="network" data-scene={scene} key={scene} aria-hidden="true">
          <div className="node">
            <svg viewBox="0 0 48 48"><rect x="9" y="11" width="30" height="20" rx="2" /><path d="M4 37h40" /></svg>
            <span>{scene === 'email' ? 'Inbox' : 'Visitor'}</span>
          </div>
          <div className="link">
            <i className="packet" /><i className="packet" /><i className="packet" />
            <i className="packet blocked" />
            <svg className="letter" viewBox="0 0 32 24"><rect x="1" y="1" width="30" height="22" rx="3" /><path d="M3 4l13 10L29 4" /></svg>
          </div>
          <div className="node gate">
            <svg viewBox="0 0 48 48">
              <path d="M24 5l16 6v11c0 10-7 17-16 21C15 39 8 32 8 22V11z" />
              <path className="tick" d="M16 24l6 6 11-12" />
            </svg>
            <span>Cloudflare</span>
          </div>
          <div className="link tunnel"><i className="packet" /><i className="packet" /><i className="packet" /></div>
          <div className="node rack">
            <div className="rack-screen"><Screen motion={motion} /></div>
            <div className="rack-lights"><i /><i /><i /><i /></div>
            <span>Phoenix</span>
          </div>
        </div>

        <div className="feature-picker" role="group" aria-label="Home server features">
          {homeServer.features.map((f) => (
            <button key={f.scene} type="button" aria-pressed={f.scene === scene} onClick={() => setScene(f.scene)}>
              {f.title}
            </button>
          ))}
        </div>
        <p className="feature-text" aria-live="polite">{feature.text}</p>
      </div>
    </article>
  );
}
