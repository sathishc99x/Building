import React, { useRef, useState } from 'react';
import '../styles/ServicesSection.css';
import { ChevronDown } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import useRevealBatch from '../hooks/useRevealBatch';
import duplexImg from '../assets/service_duplex.png';
import apartmentImg from '../assets/service_apartment_dusk.png';
import plazaImg from '../assets/service_plaza.png';
import consultancyImg from '../assets/service_consultancy.jpg';

const IMAGE_MAP = {
  duplex: duplexImg,
  apartment: apartmentImg,
  plaza: plazaImg,
  consultancy: consultancyImg,
};

const SUBTITLE_BY_ID = {
  duplex: '24+ RESIDENTIAL DUPLEX BUILDS',
  apartment: '30+ MULTI-FAMILY RESIDENTIAL BLOCKS',
  plaza: '42+ COMMERCIAL PLAZAS & RETAIL HUBS',
  consultancy: '55+ RESIDENTIAL, COMMERCIAL & INDUSTRIAL BUILDINGS',
};

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useRevealBatch(sectionRef, '.service-reveal', 100);

  return (
    <section id="services" ref={sectionRef} className="theme-light section-pad">
      <div className="container-editorial">
        <div className="services-header-grid">
          <div>
            <span className="label-editorial">OUR SERVICES &amp; PROJECT CATEGORIES</span>
            <h2 className="font-display section-heading" style={{ marginBottom: 0 }}>
              BUILT FROM DESIGN TO COMPLETION
            </h2>
          </div>

          <p className="services-intro">
            Our team manages every project from initial concept and design through final
            completion—on time and within budget—across residential, commercial, industrial, and
            rent or sale house bookings.
          </p>
        </div>

        {/* Desktop (>=1024px) 4-column equal cards & Tablet (768px-1023px) 2x2 grid */}
        <div className="services-deck">
          {SERVICES.map((service, idx) => {
            const shortTag =
              SUBTITLE_BY_ID[service.id] ||
              service.shortTag ||
              service.subtitle ||
              service.description;

            return (
              <a
                key={service.id}
                href="#contact"
                className={`service-card ratio-${idx} service-reveal reveal-batch-item`}
              >
                <img src={IMAGE_MAP[service.imageKey]} alt={service.title} className="photo-grade" />
                <div className="service-card-scrim" />

                <div className="service-card-body">
                  <div className="service-card-divider" aria-hidden="true" />
                  <div className="service-card-eyebrow-row">
                    <span className="label-editorial">{service.eyebrow}</span>
                    <span className="service-card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <h3 className="font-display service-card-title">{service.title}</h3>
                  <p className="service-card-subtitle">{shortTag}</p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Mobile (<768px) vertical click accordion */}
        <div className="services-mobile-accordion">
          {SERVICES.map((service, idx) => {
            const isOpen = openIndex === idx;
            const [numPart, countPart] = service.eyebrow.split('·').map((s) => s.trim());
            const shortTag =
              SUBTITLE_BY_ID[service.id] ||
              service.shortTag ||
              service.subtitle ||
              service.description;

            return (
              <div key={service.id} className="service-acc-item">
                <button
                  type="button"
                  className="service-acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <div className="service-acc-left">
                    <span className="label-editorial">{numPart}</span>
                    <span className="font-display service-acc-title">{service.title}</span>
                    {countPart && <span className="service-acc-count">{countPart}</span>}
                  </div>
                  <ChevronDown
                    size={18}
                    className={`service-acc-chevron ${isOpen ? 'open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="service-acc-panel">
                    <div className="service-acc-img-wrap photo-vignette">
                      <img
                        src={IMAGE_MAP[service.imageKey]}
                        alt={service.title}
                        className="photo-grade"
                      />
                    </div>
                    <p className="label-editorial" style={{ marginTop: '0.85rem' }}>
                      {service.eyebrow}
                    </p>
                    <p className="service-acc-desc">{shortTag}</p>
                    <a href="#contact" className="service-card-cta link-draw">
                      <span>BOOK NOW</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}