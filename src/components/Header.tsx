import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm text-primary'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[32px] font-bold font-serif text-accent hover:opacity-80 transition-opacity"
          >
            {siteContent.header.logo}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {siteContent.header.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm tracking-wide hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <a
              href="#cta"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#cta');
              }}
              className="hidden sm:flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent-dark hover:shadow-accent-glow transition-all duration-300"
            >
              <MessageCircle size={18} />
              <span>{siteContent.header.cta}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 hover:opacity-80 transition-opacity"
              aria-label="メニューを開く"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-primary">
          <div className="flex flex-col items-center justify-center h-full">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-background hover:text-accent transition-colors"
              aria-label="メニューを閉じる"
            >
              <X size={32} />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {siteContent.header.nav.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-3xl text-background hover:text-accent transition-colors animate-fade-in"
                  style={{
                    animationDelay: `${index * 0.05}s`,
                    opacity: 0,
                    animationFillMode: 'forwards',
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#cta');
                }}
                className="mt-4 flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-medium text-xl hover:bg-accent-dark transition-colors animate-fade-in"
                style={{
                  animationDelay: `${siteContent.header.nav.length * 0.05}s`,
                  opacity: 0,
                  animationFillMode: 'forwards',
                }}
              >
                <MessageCircle size={20} />
                <span>{siteContent.header.cta}</span>
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
