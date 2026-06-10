import React, { useEffect, useRef } from 'react';
import { Users, MessageCircle, Shield, Clock, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Users,
  MessageCircle,
  Shield,
  Clock,
};

export const WhyUsSection: React.FC = () => {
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
    <section
      id="why-us"
      ref={sectionRef}
      className="py-20 md:py-32 bg-surface relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-text mb-4 tracking-tight">
            {siteContent.whyUs.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mx-auto">
            {siteContent.whyUs.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Stats (Sticky) */}
          <div className="lg:sticky lg:top-32">
            <div className="grid grid-cols-2 gap-6" data-reveal>
              {siteContent.whyUs.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-background border border-white/8 rounded-2xl p-6 text-center"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-text-muted uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Features & Testimonials (Scrolling) */}
          <div className="space-y-8">
            {/* Features */}
            <div className="space-y-6">
              {siteContent.whyUs.features.map((feature, index) => {
                const Icon = iconMap[feature.icon as keyof typeof iconMap];
                return (
                  <div
                    key={feature.title}
                    data-reveal
                    className="bg-background border border-white/8 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${(index + 4) * 0.1}s both`,
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon size={24} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold font-heading text-text mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-text-muted leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Testimonials */}
            <div className="mt-12 space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-text mb-6">
                What Travelers Say
              </h3>
              {siteContent.whyUs.testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.author}
                  data-reveal
                  className="bg-background border border-white/8 rounded-2xl p-6"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${(index + 8) * 0.1}s both`,
                  }}
                >
                  {/* Rating */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-primary text-primary" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-text leading-relaxed mb-4 italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-text font-medium">{testimonial.author}</div>
                      <div className="text-sm text-text-muted">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
