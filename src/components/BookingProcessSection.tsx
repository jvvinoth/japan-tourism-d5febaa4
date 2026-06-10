import React, { useEffect, useRef } from 'react';
import { MessageSquare, Settings, CheckCircle, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  MessageSquare,
  Settings,
  CheckCircle,
};

export const BookingProcessSection: React.FC = () => {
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
      id="booking"
      ref={sectionRef}
      className="py-20 md:py-32 bg-surface relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-text mb-4 tracking-tight">
            {siteContent.bookingProcess.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.bookingProcess.subheading}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {siteContent.bookingProcess.steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              return (
                <div
                  key={step.number}
                  data-reveal
                  className="relative"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`,
                  }}
                >
                  {/* Mobile Connection Line */}
                  {index < siteContent.bookingProcess.steps.length - 1 && (
                    <div className="md:hidden absolute top-20 left-10 w-0.5 h-full bg-gradient-to-b from-primary to-accent" />
                  )}

                  <div className="relative bg-background border border-white/8 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 h-full">
                    {/* Icon Container */}
                    <div className="relative inline-block mb-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
                        <Icon size={32} className="text-white" />
                      </div>
                      {/* Step Number Badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-surface border-2 border-primary flex items-center justify-center">
                        <span className="text-primary font-bold text-sm">{step.number}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl md:text-3xl font-bold font-heading text-text mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Guarantees */}
        <div
          data-reveal
          className="mt-16 bg-background border border-white/8 rounded-2xl p-8 md:p-10"
        >
          <h3 className="text-2xl md:text-3xl font-bold font-heading text-text mb-6 text-center">
            Our Booking Guarantees
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {siteContent.bookingProcess.guarantees.map((guarantee) => (
              <div key={guarantee} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check size={16} className="text-primary" />
                </div>
                <span className="text-text">{guarantee}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/${siteContent.header.whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <MessageSquare size={20} />
              <span>Start Your Journey Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
