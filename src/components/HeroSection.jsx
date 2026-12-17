
import React, { useEffect, useRef, useState } from 'react';
import '../styles/HeroSection.css';
import heroBg from '../assets/hero.png';
import { OrangeRollButton } from './Header';
import { ArrowRight, MapPin } from 'lucide-react';

export default function HeroSection() {
  const imgRef = useRef(null);

  const [revealed, setRevealed] = useState(false);
  const [zonesPaused, setZonesPaused] = useState(false);

  // HERO REVEAL ANIMATION
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      requestAnimationFrame(() => setRevealed(true));
    }, 620);

    return () => clearTimeout(timer);
  }, []);

  // HERO PARALLAX ANIMATION
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return undefined;

    const state = {
      scrollY: window.scrollY,
      tiltX: 0,
      tiltY: 0,
      curX: 0,
      curY: 0,
      curScroll: window.scrollY,
    };

    let rafId = 0;

    const update = () => {
      state.curScroll += (state.scrollY - state.curScroll) * 0.14;
      state.curX += (state.tiltX - state.curX) * 0.12;
      state.curY += (state.tiltY - state.curY) * 0.12;

      if (imgRef.current) {
        const py = Math.min(state.curScroll * 0.24, 160);

        imgRef.current.style.transform =
          `translate3d(${state.curX.toFixed(2)}px, ${(py + state.curY).toFixed(2)}px, 0) scale(1.06)`;
      }

      const settled =
        Math.abs(state.scrollY - state.curScroll) < 0.2 &&
        Math.abs(state.tiltX - state.curX) < 0.05 &&
        Math.abs(state.tiltY - state.curY) < 0.05;

      if (!settled && state.scrollY < window.innerHeight * 1.35) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId && window.scrollY < window.innerHeight * 1.35) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onScroll = () => {
      state.scrollY = window.scrollY;
      schedule();
    };

    const onMove = (e) => {
      if (
        window.innerWidth < 900 ||
        window.scrollY >= window.innerHeight * 1.1
      ) return;

      const nx =
        (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;

      const ny =
        (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

      state.tiltX = -nx * 10;
      state.tiltY = -ny * 7;

      schedule();
    };

    schedule();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);

      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  // PAUSE / RESUME LOCATION MARQUEE
  const toggleZones = () => {
    setZonesPaused((prev) => !prev);
  };

  return (
    <section
      id="home"
      className={`hero-section ${revealed ? 'is-revealed' : ''}`}
    >
      {/* BACKGROUND */}
      <div className="hero-bg-wrap photo-vignette">
        <div
          ref={imgRef}
          role="img"
          aria-label="Modern multi-story concrete and timber residential building in Chennai"
          className="hero-bg-img photo-grade"
          style={{ backgroundImage: `url(${heroBg})` }}
        />

        <div className="hero-scrim-left" />
        <div className="hero-scrim-bottom" />
      </div>

      {/* HERO CONTENT */}
      <div className="container-editorial hero-content">

        {/* EYEBROW */}
        <div
          className="hero-eyebrow hero-reveal-item"
          style={{ '--reveal-delay': '0ms' }}
        >
          <span className="hero-eyebrow-line" />

          <MapPin
            size={15}
            className="hero-pin-icon"
            aria-hidden="true"
          />

          <span>14 YEARS OF EXCELLENCE · VELACHERY, CHENNAI</span>
        </div>

        {/* MAIN TITLE */}
        <h1
          className="font-display hero-title hero-reveal-item"
          style={{ '--reveal-delay': '80ms' }}
        >
          <span className="hero-title-white">
            BUILD YOUR HOUSE
            <br />
            WITH
          </span>

          <br />

          <span className="hero-title-gold">
            SAPTHASHREE
            <br />

            <span className="hero-title-end">
              CONSTRUCTION

              <span
                className="hero-accent-bar"
                aria-hidden="true"
              />
            </span>
          </span>
        </h1>

        {/* DESCRIPTION */}
        <p
          className="hero-subcopy hero-reveal-item"
          style={{ '--reveal-delay': '160ms' }}
        >
          Residential, commercial, and industrial projects managed
          from initial design to completion—delivering lasting quality,
          timely execution, and house bookings for rent or sale.
        </p>

        {/* BUTTONS */}
        <div
          className="hero-actions hero-reveal-item"
          style={{ '--reveal-delay': '240ms' }}
        >
          <OrangeRollButton
            label="BOOK NOW"
            href="#contact"
          />

          <a
            href="#projects"
            className="hero-explore-link link-draw"
          >
            <span>EXPLORE PROJECTS</span>

            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div
        className="hero-bottom-bar hero-reveal-item"
        style={{ '--reveal-delay': '320ms' }}
      >
        <div className="container-editorial hero-bottom-inner">

          {/* LOCATION AND SERVICES MARQUEE */}
          <button
            type="button"
            className={`hero-zones-marquee ${zonesPaused ? 'is-paused' : ''}`}
            onClick={toggleZones}
            aria-pressed={zonesPaused}
            aria-label={
              zonesPaused
                ? 'Resume scrolling locations and services'
                : 'Pause scrolling locations and services'
            }
          >
            <span className="hero-zones-track">

              <span className="hero-zones-content">
                Velachery <span>/</span>
                Madipakkam <span>/</span>
                Tambaram West <span>/</span>
                Pallavaram <span>/</span>
                Poonamalle <span>/</span>
                Padappai <span>/</span>
                Residential <span>/</span>
                Commercial <span>/</span>
                Industrial <span>/</span>
                Rent &amp; Sale Bookings
              </span>

              {/* DUPLICATE FOR SEAMLESS LOOP */}
              <span
                className="hero-zones-content"
                aria-hidden="true"
              >
                Velachery <span>/</span>
                Madipakkam <span>/</span>
                Tambaram West <span>/</span>
                Pallavaram <span>/</span>
                Poonamalle <span>/</span>
                Padappai <span>/</span>
                Residential <span>/</span>
                Commercial <span>/</span>
                Industrial <span>/</span>
                Rent &amp; Sale Bookings
              </span>

            </span>
          </button>

          {/* SCROLL CUE */}
          <a
            href="#about"
            className="hero-scroll-cue"
          >
            <span>SCROLL TO BUILD</span>

            <span
              className="scroll-line-track"
              aria-hidden="true"
            >
              <span className="scroll-line-runner" />
            </span>
          </a>

        </div>
      </div>
    </section>
  );
}
