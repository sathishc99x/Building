
import React, { useEffect, useState } from 'react';
import '../styles/Preloader.css';
import brandLogo from '../assets/sapthashree-logo.png';

export default function Preloader() {
  const [phase, setPhase] = useState('loading');
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    let current = 0;
    let startTimer;
    let intervalId;
    let exitTimer;
    let doneTimer;

    // Initial delay: 500ms
    startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        current += 1;

        setPercent(current);

        if (current >= 100) {
          window.clearInterval(intervalId);

          // Wait after reaching 100%
          exitTimer = window.setTimeout(() => {
            setPhase('exiting');
          }, 300);

          // Remove preloader
          doneTimer = window.setTimeout(() => {
            document.body.style.overflow = previousOverflow;
            setPhase('done');
          }, 750);
        }
      }, 30);
    }, 500);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(intervalId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);

      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`site-preloader ${phase === 'exiting' ? 'exiting' : ''}`}
      aria-hidden={phase === 'exiting'}
    >
      <div className="preloader-inner">

        {/* Brand Logo */}
        <div className="preloader-emblem">
          <img
            src={brandLogo}
            alt="Sapthashree Construction"
            className="preloader-logo-img"
            loading="eager"
            decoding="sync"
          />
        </div>

        {/* Brand Title */}
        <h1 className="font-display preloader-title">
          SAPTHASHREE CONSTRUCTION
        </h1>

        {/* Subtitle */}
        <div className="preloader-sub">
          <span>14 YEARS OF EXCELLENCE</span>
          <span className="preloader-dot" aria-hidden="true">
            ·
          </span>
          <span>CHENNAI</span>
        </div>

        {/* Progress Bar */}
        <div
          className="preloader-progress-wrap"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div className="preloader-bar-track">
            <div
              className="preloader-bar-fill"
              style={{
                transform: `scaleX(${percent / 100})`,
              }}
            />
          </div>

          <span className="preloader-pct">
            {percent}%
          </span>
        </div>

      </div>
    </div>
  );
}
