import React from 'react';
import { Instagram, Facebook, Twitter, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const socialIconMap: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  Twitter,
};

export function Footer() {
  const { footer } = siteContent;

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="text-4xl font-bold font-serif text-accent mb-4">
              {footer.logo}
            </div>
            <p className="text-lg font-serif text-surface mb-4">
              {footer.tagline}
            </p>
            <p className="text-sm text-surface/80 leading-relaxed mb-6 max-w-sm">
              {footer.about}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {footer.social.map((social) => {
                const Icon = socialIconMap[social.icon];
                return (
                  <a
                    key={social.icon}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {footer.sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          handleNavClick(link.href);
                        }
                      }}
                      className="text-sm text-surface/80 hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-surface/60">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span>{footer.copyright}</span>
            <span className="hidden md:inline">|</span>
            <span className="text-xs">{footer.license}</span>
          </div>
          <div className="text-xs">
            Built with care for travelers
          </div>
        </div>
      </div>
    </footer>
  );
}
