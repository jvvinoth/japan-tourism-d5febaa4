import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Mail, Phone, MapPin, Clock, Instagram, Facebook, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tourType: '',
    date: '',
    message: '',
  });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you shortly.');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-text mb-4 tracking-tight">
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto">
            {siteContent.contact.subheading}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Form */}
          <div data-reveal>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.namePlaceholder}
                  required
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.emailPlaceholder}
                  required
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.phonePlaceholder}
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              {/* Tour Type & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <select
                  name="tourType"
                  value={formData.tourType}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text focus:outline-none focus:border-primary transition-colors duration-200"
                >
                  <option value="">{siteContent.contact.form.tourTypePlaceholder}</option>
                  {siteContent.contact.form.tourTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.datePlaceholder}
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.messagePlaceholder}
                  rows={6}
                  required
                  className="w-full px-5 py-4 bg-surface border border-white/8 rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary w-full">
                {siteContent.contact.form.submitButton}
              </button>
            </form>
          </div>

          {/* Right Column - Contact Info & Social Proof */}
          <div data-reveal className="space-y-8">
            {/* Contact Information */}
            <div className="bg-surface border border-white/8 rounded-2xl p-8">
              <h3 className="text-2xl font-bold font-heading text-text mb-6">
                Get in Touch
              </h3>
              <div className="space-y-4">
                <a
                  href={`https://wa.me/${siteContent.contact.info.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-text hover:text-primary transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <MessageCircle size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted">WhatsApp</div>
                    <div className="font-medium">{siteContent.contact.info.whatsapp}</div>
                  </div>
                </a>

                <a
                  href={`mailto:${siteContent.contact.info.email}`}
                  className="flex items-center gap-4 text-text hover:text-primary transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted">Email</div>
                    <div className="font-medium">{siteContent.contact.info.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${siteContent.contact.info.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-4 text-text hover:text-primary transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted">Phone</div>
                    <div className="font-medium">{siteContent.contact.info.phone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-text">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted">Office</div>
                    <div className="font-medium">{siteContent.contact.info.address}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-text">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-text-muted">Hours</div>
                    <div className="font-medium">{siteContent.contact.info.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="bg-surface border border-white/8 rounded-2xl p-8">
              <h3 className="text-2xl font-bold font-heading text-text mb-6">
                {siteContent.contact.socialProof.heading}
              </h3>
              <div className="space-y-4">
                {siteContent.contact.socialProof.platforms.map((platform) => (
                  <div key={platform.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {platform.name === 'Instagram' && <Instagram size={20} className="text-accent" />}
                      {platform.name === 'Facebook' && <Facebook size={20} className="text-accent" />}
                      {platform.name === 'TripAdvisor' && <Star size={20} className="text-accent" />}
                      <div>
                        <div className="font-medium text-text">{platform.name}</div>
                        {'handle' in platform && (
                          <div className="text-sm text-text-muted">{platform.handle}</div>
                        )}
                      </div>
                    </div>
                    <div className="text-primary font-bold">
                      {'followers' in platform ? platform.followers : platform.reviews}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick WhatsApp CTA */}
            <a
              href={`https://wa.me/${siteContent.contact.info.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gradient-to-r from-primary to-accent text-white rounded-2xl p-8 text-center hover:shadow-glow transition-all duration-300"
            >
              <MessageCircle size={32} className="mx-auto mb-3" />
              <div className="text-xl font-bold mb-2">Prefer to Chat?</div>
              <div className="text-sm opacity-90">We're available on WhatsApp now</div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
