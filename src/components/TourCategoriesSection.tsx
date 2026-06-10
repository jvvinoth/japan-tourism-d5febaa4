import React, { useEffect, useRef } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const TourCategoriesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 md:space-y-24">
        {/* Inbound Tours - Image Left, Content Right */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image */}
          <div data-reveal className="order-2 md:order-1">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <img
                src={siteContent.tourCategories.inbound.image}
                alt={siteContent.tourCategories.inbound.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div data-reveal className="order-1 md:order-2 space-y-6">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium mb-4 uppercase tracking-wider">
                {siteContent.tourCategories.inbound.subtitle}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4 tracking-tight">
                {siteContent.tourCategories.inbound.title}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {siteContent.tourCategories.inbound.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {siteContent.tourCategories.inbound.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check size={14} className="text-primary" />
                  </div>
                  <span className="text-text">{feature}</span>
                </div>
              ))}
            </div>

            {/* Sample Itinerary */}
            <div className="bg-surface border border-white/8 rounded-2xl p-6">
              <h4 className="text-xl font-bold font-heading text-text mb-4">
                {siteContent.tourCategories.inbound.sampleItinerary.title}
              </h4>
              <div className="space-y-2">
                {siteContent.tourCategories.inbound.sampleItinerary.days.map((day, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {index + 1}
                    </div>
                    <span className="text-text-muted pt-0.5">{day.replace(/^Day \d+: /, '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#tours"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              <span>View Inbound Tours</span>
              <ChevronRight size={20} />
            </a>
          </div>
        </div>

        {/* Domestic Tours - Content Left, Image Right */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <div data-reveal className="space-y-6">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4 uppercase tracking-wider">
                {siteContent.tourCategories.domestic.subtitle}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-text mb-4 tracking-tight">
                {siteContent.tourCategories.domestic.title}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed">
                {siteContent.tourCategories.domestic.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {siteContent.tourCategories.domestic.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check size={14} className="text-primary" />
                  </div>
                  <span className="text-text">{feature}</span>
                </div>
              ))}
            </div>

            {/* Sample Itinerary */}
            <div className="bg-surface border border-white/8 rounded-2xl p-6">
              <h4 className="text-xl font-bold font-heading text-text mb-4">
                {siteContent.tourCategories.domestic.sampleItinerary.title}
              </h4>
              <div className="space-y-2">
                {siteContent.tourCategories.domestic.sampleItinerary.days.map((day, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {index + 1}
                    </div>
                    <span className="text-text-muted pt-0.5">{day.replace(/^Day \d+: /, '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#tours"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              <span>View Domestic Tours</span>
              <ChevronRight size={20} />
            </a>
          </div>

          {/* Image */}
          <div data-reveal>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <img
                src={siteContent.tourCategories.domestic.image}
                alt={siteContent.tourCategories.domestic.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
