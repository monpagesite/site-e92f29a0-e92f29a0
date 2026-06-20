import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function HeroSection() {
  const { hero } = siteContent;

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen bg-background overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#F0EDE8,transparent_50%)] pointer-events-none" />

      <div className="relative grid grid-cols-1 lg:grid-cols-[55fr_45fr] min-h-screen">
        {/* Left Column - Content */}
        <div className="flex flex-col justify-center py-24 md:py-32 lg:py-40 px-6 md:px-12 lg:px-16 max-w-4xl">
          {/* Overline Badge */}
          <span className="inline-block text-xs uppercase tracking-widest text-secondary border border-border rounded-full px-4 py-1.5 mb-6 self-start animate-fade-in">
            {hero.badge}
          </span>

          {/* Headline */}
          <h1 className="font-serif font-semibold text-6xl md:text-7xl lg:text-8xl leading-[1.1] text-primary tracking-tight mb-6 animate-fade-in-up">
            {hero.headline.line1}
            <br />
            <span className="text-accent">{hero.headline.accentWord}</span>
            {hero.headline.line2.replace(hero.headline.accentWord, '')}
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {hero.subtext}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a
              href="#cta"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#cta');
              }}
              className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-accent-dark hover:shadow-accent-glow transition-all duration-300"
            >
              <span>{hero.cta.primary}</span>
              <ArrowRight size={20} />
            </a>
            <a
              href="#destinations"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#destinations');
              }}
              className="inline-flex items-center justify-center gap-2 border-2 border-secondary text-secondary px-8 py-4 rounded-full font-medium hover:bg-secondary hover:text-white transition-all duration-300"
            >
              <span>{hero.cta.secondary}</span>
            </a>
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="relative h-[500px] lg:h-full overflow-hidden lg:rounded-bl-[80px]">
          <img
            src={hero.imageUrl}
            alt={hero.imageAlt}
            className="absolute inset-0 w-full h-full object-cover animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />

          {/* Floating Badge */}
          <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Phone size={18} className="text-accent" />
            <span className="text-sm font-medium text-primary">{hero.badge2}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
