import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Award,
  Users,
  Star,
};

export function TrustSection() {
  const { trust } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-primary text-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {trust.stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className={`flex flex-col items-center text-center transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Icon size={48} className="text-accent mb-4" strokeWidth={1.5} />
                <div className="font-serif font-bold text-5xl md:text-6xl text-white mb-2">
                  {stat.number}
                  {stat.sublabel && (
                    <span className="text-3xl text-secondary ml-1">{stat.sublabel}</span>
                  )}
                </div>
                <div className="text-sm uppercase tracking-widest text-secondary">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
