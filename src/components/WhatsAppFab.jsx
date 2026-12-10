import React from 'react';
import '../styles/WhatsAppFab.css';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/918939515151?text=Hello%20Sapthashree%20Construction%2C%20I%20would%20like%20to%20inquire%20about%20a%20project."
      target="_blank"
      rel="noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={26} aria-hidden="true" />
    </a>
  );
}
