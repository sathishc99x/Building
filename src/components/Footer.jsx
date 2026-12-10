import React from 'react';
import '../styles/Footer.css';
import { ArrowUp, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { FOOTER_AREAS, NAV_LINKS } from '../data/siteData';
import brandLogo from '../assets/sapthashree-logo.png';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container-editorial">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-head">
              <img
                src={brandLogo}
                alt="Sapthashree Construction"
                className="footer-brand-logo"
              />
            </div>

            <p className="footer-brand-desc">
              Sapthashree Construction specializes in residential, commercial, and industrial
              projects from design to completion, backed by 14 years of experience and house
              bookings for rent or sale.
            </p>

            <div className="footer-ceo">
              FOUNDER &amp; CEO: RAKESH DAYALAN · 14 YEARS OF EXCELLENCE
            </div>
          </div>

          <div className="footer-right-cols">
            <div>
              <div className="footer-col-title">PROJECT AREAS</div>
              <ul className="footer-link-list">
                {FOOTER_AREAS.map((area) => (
                  <li key={area}>
                    <a href="#projects">{area}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-col-title">IMPORTANT LINKS</div>
              <ul className="footer-link-list">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-col-title">CONTACT US</div>
              <ul className="footer-link-list">
                <li className="footer-contact-row">
                  <MapPin size={15} className="footer-contact-icon is-pin" aria-hidden="true" />
                  <span>No. 29, Karnam Street, Velachery, Chennai, Tamil Nadu - 600 042</span>
                </li>
                <li>
                  <a href="tel:+918939515151" className="footer-contact-link">
                    <Phone size={15} className="footer-contact-icon" aria-hidden="true" />
                    <span>+91 89395 15151</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:sapthashreeconstructions@gmail.com"
                    className="footer-contact-link"
                  >
                    <Mail size={15} className="footer-contact-icon" aria-hidden="true" />
                    <span>sapthashreeconstructions@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 Sapthashree Construction. All rights reserved.</span>

          <div className="footer-bottom-right">
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/sapthashree_construction?lqvp=OWJrd280aDc2cG0z"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sapthashree Construction on Instagram"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <Instagram size={14} />
                <span>INSTAGRAM</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61593207540631"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sapthashree Construction on Facebook"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <Facebook size={14} />
                <span>FACEBOOK</span>
              </a>
            </div>

            <button type="button" className="go-top-btn" onClick={scrollToTop}>
              <span>GO TO TOP</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        SAPTHASHREE
      </div>
    </footer>
  );
}