import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Info, Clock, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedToursSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState(0);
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

    const cards = sectionRef.current?.querySelectorAll('[data-reveal]');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [activeFilter]);

  const filteredTours = activeFilter === 0
    ? siteContent.featuredTours.tours
    : siteContent.featuredTours.tours.filter((tour) =>
        tour.tags.includes(siteContent.featuredTours.filters[activeFilter])
      );

  return (
    <section
      id="tours"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-text mb-4 tracking-tight">
            {siteContent.featuredTours.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {siteContent.featuredTours.subheading}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mb-12 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex gap-3 min-w-max md:justify-center">
            {siteContent.featuredTours.filters.map((filter, index) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(index)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeFilter === index
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-white/8 text-text-muted hover:border-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Tour Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {filteredTours.map((tour, index) => (
            <div
              key={tour.id}
              data-reveal
              className={`tour-card group ${tour.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="bg-surface border border-white/8 rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:translate-y-[-4px] hover:shadow-card-hover">
                {/* Image Container */}
                <div className={`relative overflow-hidden ${tour.featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium uppercase flex items-center gap-1">
                    <Clock size={12} />
                    {tour.duration}
                  </div>

                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-text px-3 py-1 rounded-full text-sm font-bold">
                    {tour.price}
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl md:text-3xl font-bold font-heading text-text mb-3 group-hover:text-primary transition-colors duration-200">
                    {tour.title}
                  </h3>
                  
                  <p className="text-text-muted mb-4 flex-1 leading-relaxed">
                    {tour.description}
                  </p>

                  {/* Highlights */}
                  {tour.highlights && (
                    <div className="mb-4 space-y-2">
                      {tour.highlights.slice(0, 3).map((highlight, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-text-muted">
                          <MapPin size={14} className="text-accent flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tour.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-background/50 border border-white/8 rounded-full text-xs text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex gap-3 mt-auto">
                    <a
                      href={`https://wa.me/${siteContent.header.whatsappNumber.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-primary text-white px-4 py-3 rounded-full font-medium uppercase tracking-wider text-sm text-center hover:shadow-glow transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={16} />
                      <span>Book Now</span>
                    </a>
                    <button className="px-4 py-3 border-2 border-accent text-accent rounded-full hover:bg-accent hover:text-background transition-all duration-300 flex items-center justify-center">
                      <Info size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
