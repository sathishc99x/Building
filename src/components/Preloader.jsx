import React, { useEffect, useState } from 'react';
import '../styles/Preloader.css';
import brandLogo from '../assets/sapthashree-logo.png';

export default function Preloader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'exiting' | 'done'
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let current = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    // 30ms x 100 steps = 3000ms (3 seconds), always runs 0 -> 100 on all screens
    const intervalId = window.setInterval(() => {
      current += 1;
      setPercent(current);

      if (current >= 100) {
        window.clearInterval(intervalId);
        exitTimer = window.setTimeout(() => setPhase('exiting'), 120);
        doneTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase('done');
        }, 500);
      }
    }, 30);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`site-preloader ${phase === 'exiting' ? 'exiting' : ''}`}
      aria-hidden={phase === 'exiting'}
    >
      <div className="preloader-inner">
        <div className="preloader-emblem">
          <img
            src={brandLogo}
            alt="Sapthashree Construction"
            className="preloader-logo-img"
            loading="eager"
            decoding="sync"
          />
        </div>

        <div className="font-display preloader-title">SAPTHASHREE CONSTRUCTION</div>
        <div className="preloader-sub">
          <span>14 YEARS OF EXCELLENCE</span>
          <span className="preloader-dot" aria-hidden="true">·</span>
          <span>CHENNAI</span>
        </div>

        <div className="preloader-progress-wrap">
          <div className="preloader-bar-track">
            <div
              className="preloader-bar-fill"
              style={{ transform: `scaleX(${percent / 100})` }}
            />
          </div>
          <span className="preloader-pct">{percent}%</span>
        </div>
      </div>
    </div>
  );
}