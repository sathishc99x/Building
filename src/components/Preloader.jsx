import React, { useEffect, useRef, useState } from 'react';
import '../styles/Preloader.css';
import brandLogo from '../assets/sapthashree-logo.png';

export default function Preloader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'exiting' | 'done'
  const barRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      return undefined;
    }

    const duration = 3000; // 3 seconds total
    let rafId = 0;
    let startTime = null;
    let lastShown = -1;
    let exitTimer = 0;
    let doneTimer = 0;

    // Lock body scroll while preloader is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out curve from 0% to 100%
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.round(eased * 100);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (pctRef.current && pct !== lastShown) {
        lastShown = pct;
        pctRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setPhase('exiting'), 120);
        doneTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase('done');
        }, 520);
      }
    };

    // Start after first paint so 00% -> 100% never jumps
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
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
            <div ref={barRef} className="preloader-bar-fill" />
          </div>
          <span ref={pctRef} className="preloader-pct">00%</span>
        </div>
      </div>
    </div>
  );
}