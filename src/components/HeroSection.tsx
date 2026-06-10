import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, ChevronDown } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const [activeTourMode, setActiveTourMode] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setParallaxOffset(scrolled * 0.3);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const toursSection = document.querySelector('#tours');
    if (toursSection) {
      const offset = 80;
      const elementPosition = toursSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${parallaxOffset}px)`,
          background: `radial-gradient(ellipse at top right, rgba(255,107,53,0.08) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 w-full">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          {/* Left Column - 60% */}
          <div className="md:col-span-3 space-y-8" data-reveal>
            {/* Badge */}
            <div
              className="inline-block"
              style={{ animation: 'fadeInUp 0.8s ease-out 0s both' }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-surface border border-primary text-primary text-sm font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold font-heading leading-[0.95] tracking-tight"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.1s both' }}
            >
              <span className="text-text">{siteContent.hero.headline.main}</span>
              <br />
              <span className="gradient-text">{siteContent.hero.headline.gradient}</span>
            </h1>

            {/* Subtext */}
            <p
              className="text-xl md:text-2xl text-text-muted max-w-xl leading-relaxed"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* Tour Mode Toggle */}
            <div
              className="flex gap-3 flex-wrap"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}
            >
              {siteContent.hero.tourModes.map((mode, index) => (
                <button
                  key={mode}
                  onClick={() => setActiveTourMode(index)}
                  className={`px-6 py-3 rounded-full font-medium uppercase tracking-wider text-sm transition-all duration-300 ${
                    activeTourMode === index
                      ? 'bg-primary text-white shadow-glow'
                      : 'border-2 border-white/20 text-text-muted hover:border-white/40'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-4"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
            >
              <a
                href={`https://wa.me/${siteContent.header.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                <span>{siteContent.hero.ctaPrimary}</span>
              </a>
              <a
                href="#tours"
                onClick={handleExploreClick}
                className="flex items-center justify-center gap-2 text-accent hover:text-accent/80 transition-colors duration-200 text-lg font-medium"
              >
                <span>{siteContent.hero.ctaSecondary}</span>
                <ChevronDown size={20} className="animate-bounce" />
              </a>
            </div>
          </div>

          {/* Right Column - 40% */}
          <div
            className="md:col-span-2 relative"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.5s both' }}
          >
            <div className="relative md:ml-[-40px] z-10">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-hero">
                <img
                  src={siteContent.hero.heroImage}
                  alt="Japan - Mount Fuji with cherry blossoms"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
