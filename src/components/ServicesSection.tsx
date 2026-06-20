import React, { useEffect, useRef, useState } from 'react';
import { Compass, Users, Globe, Shield, CalendarCheck, Heart, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Compass,
  Users,
  Globe,
  Shield,
  CalendarCheck,
  Heart,
};

export function ServicesSection() {
  const { services } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-background py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs uppercase tracking-widest text-secondary mb-4">
            {services.overline}
          </span>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-primary leading-tight mb-6 whitespace-pre-line">
            {services.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {services.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={index}
                className={`bg-surface rounded-2xl p-8 border border-border hover:shadow-card-hover transition-all duration-300 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <Icon size={28} className="text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif font-semibold text-2xl text-primary mb-4">
                  {feature.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
