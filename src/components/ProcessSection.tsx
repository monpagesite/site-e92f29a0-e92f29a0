import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, FileText, CheckCircle, Plane, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  FileText,
  CheckCircle,
  Plane,
};

export function ProcessSection() {
  const { process } = siteContent;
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
    <section id="process" ref={sectionRef} className="bg-surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs uppercase tracking-widest text-secondary mb-4">
            {process.overline}
          </span>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-primary leading-tight mb-6 whitespace-pre-line">
            {process.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {process.subtext}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {process.steps.map((step, index) => {
              const Icon = iconMap[step.icon];
              return (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Number Badge */}
                  <div className="relative z-10 w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0 shadow-accent-glow">
                    <span className="font-serif font-bold text-2xl text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Content Card */}
                  <div className="bg-background rounded-2xl p-6 border border-border text-center lg:text-left">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 mx-auto lg:mx-0">
                      <Icon size={24} className="text-secondary" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
