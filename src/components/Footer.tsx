import React from 'react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="text-2xl font-bold font-heading text-primary mb-4">
                {siteContent.header.logo}
              </div>
              <p className="text-text-muted text-sm leading-relaxed mb-6">
                {siteContent.footer.tagline}
              </p>
              {/* Certifications */}
              <div className="space-y-2">
                {siteContent.footer.certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-xs text-text-muted">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            {siteContent.footer.columns.map((column) => (
              <div key={column.title}>
                <h4 className="text-text font-bold font-heading mb-4 uppercase tracking-wider text-sm">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-text-muted hover:text-primary transition-colors duration-200 text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-text-muted text-sm">
              {siteContent.footer.copyright}
            </div>
            <div className="flex gap-6">
              {siteContent.footer.legal.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-text-muted hover:text-primary transition-colors duration-200 text-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
