
import React, { useRef, useState } from "react";
import "../styles/ServicesSection.css";

import { ChevronDown } from "lucide-react";

import { SERVICES } from "../data/siteData";
import useRevealBatch from "../hooks/useRevealBatch";

import duplexImg from "../assets/service_duplex.png";
import apartmentImg from "../assets/service_apartment_dusk.png";
import plazaImg from "../assets/service_plaza.png";
import consultancyImg from "../assets/service_consultancy.jpg";

// Service images
const IMAGE_MAP = {
  duplex: duplexImg,
  apartment: apartmentImg,
  plaza: plazaImg,
  consultancy: consultancyImg,
};

// Service subtitles
const SUBTITLE_BY_ID = {
  duplex: "24+ RESIDENTIAL DUPLEX BUILDS",
  apartment: "30+ MULTI-FAMILY RESIDENTIAL BLOCKS",
  plaza: "42+ COMMERCIAL PLAZAS & RETAIL HUBS",
  consultancy:
    "55+ RESIDENTIAL, COMMERCIAL & INDUSTRIAL BUILDINGS",
};

export default function ServicesSection() {
  const sectionRef = useRef(null);

  const [openIndex, setOpenIndex] = useState(0);

  // Scroll reveal animation
  useRevealBatch(sectionRef, ".service-reveal", 100);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="theme-light section-pad services-section"
    >
      <div className="container-editorial">

        {/* HEADER SECTION */}

        <div className="services-header-grid">

          <div className="services-heading-content">

            <span className="label-editorial">
              OUR SERVICES &amp; PROJECT CATEGORIES
            </span>

            <h2 className="font-display section-heading">
              BUILT FROM DESIGN
              <br />
              TO COMPLETION
            </h2>

          </div>

          <p className="services-intro">
            Our team manages every project from initial concept
            and design through final completion—on time and within
            budget—across residential, commercial, industrial,
            and rent or sale house bookings.
          </p>

        </div>

        {/* DESKTOP AND TABLET SERVICE CARDS */}

        <div className="services-deck">

          {SERVICES.map((service, idx) => {

            const shortTag =
              SUBTITLE_BY_ID[service.id] ||
              service.shortTag ||
              service.subtitle ||
              service.description;

            const image = IMAGE_MAP[service.imageKey];

            return (

              <a
                key={service.id}
                href="#contact"
                className={`service-card ratio-${idx} service-reveal reveal-batch-item`}
              >

                {/* Background Image */}

                <img
                  src={image}
                  alt={service.title}
                  className="photo-grade"
                  loading="lazy"
                  draggable="false"
                />

                {/* Dark Image Overlay */}

                <div className="service-card-scrim"></div>

                {/* Card Content */}

                <div className="service-card-body">

                  <div className="service-card-divider"></div>

                  <div className="service-card-eyebrow-row">

                    <span className="label-editorial">
                      {service.eyebrow}
                    </span>

                    <span className="service-card-arrow">
                      ↗
                    </span>

                  </div>

                  <h3 className="font-display service-card-title">
                    {service.title}
                  </h3>

                  <p className="service-card-subtitle">
                    {shortTag}
                  </p>

                </div>

              </a>

            );

          })}

        </div>

        {/* MOBILE ACCORDION */}

        <div className="services-mobile-accordion">

          {SERVICES.map((service, idx) => {

            const isOpen = openIndex === idx;

            const eyebrowParts = (service.eyebrow || "").split("·");

            const numPart = eyebrowParts[0]?.trim();

            const countPart = eyebrowParts[1]?.trim();

            const shortTag =
              SUBTITLE_BY_ID[service.id] ||
              service.shortTag ||
              service.subtitle ||
              service.description;

            const image = IMAGE_MAP[service.imageKey];

            return (

              <div
                key={service.id}
                className="service-acc-item"
              >

                {/* Accordion Button */}

                <button
                  type="button"
                  className="service-acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : idx)
                  }
                >

                  <div className="service-acc-left">

                    <span className="service-acc-number">
                      {numPart}
                    </span>

                    <span className="font-display service-acc-title">
                      {service.title}
                    </span>

                    {countPart && (
                      <span className="service-acc-count">
                        {countPart}
                      </span>
                    )}

                  </div>

                  <ChevronDown
                    size={20}
                    className={`service-acc-chevron ${
                      isOpen ? "open" : ""
                    }`}
                  />

                </button>

                {/* Accordion Content */}

                {isOpen && (

                  <div className="service-acc-panel">

                    <div className="service-acc-img-wrap">

                      <img
                        src={image}
                        alt={service.title}
                        className="photo-grade"
                        loading="lazy"
                        draggable="false"
                      />

                    </div>

                    <p className="service-acc-eyebrow">
                      {service.eyebrow}
                    </p>

                    <p className="service-acc-desc">
                      {shortTag}
                    </p>

                    <a
                      href="#contact"
                      className="service-card-cta"
                    >
                      <span>BOOK NOW</span>
                      <span>↗</span>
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
