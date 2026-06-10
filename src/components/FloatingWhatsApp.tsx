import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Show tooltip after 3 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    // Hide tooltip after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(tooltipTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-4 animate-bounce-subtle">
          <div className="relative bg-white text-background px-4 py-2 rounded-xl shadow-lg whitespace-nowrap">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-1 -right-1 w-5 h-5 bg-background text-white rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
              aria-label="Close tooltip"
            >
              <X size={12} />
            </button>
            <div className="font-medium">{siteContent.floatingWhatsApp.message}</div>
            <div className="absolute bottom-0 right-6 w-3 h-3 bg-white transform translate-y-1/2 rotate-45" />
          </div>
        </div>
      )}

      {/* Button */}
      <a
        href={`https://wa.me/${siteContent.floatingWhatsApp.number.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full shadow-glow hover:shadow-glow-intense transition-all duration-300 hover:scale-110 group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} className="text-white animate-pulse-subtle" />
      </a>
    </div>
  );
};
