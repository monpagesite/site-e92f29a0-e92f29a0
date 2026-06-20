import React, { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function TestimonialsSection() {
  const { testimonials } = siteContent;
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
    <section id="testimonials" ref={sectionRef} className="bg-background py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs uppercase tracking-widest text-secondary mb-4">
            {testimonials.overline}
          </span>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-primary leading-tight">
            {testimonials.headline}
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div
          className={`bg-surface rounded-2xl p-8 md:p-12 border border-border shadow-card mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <img
                src={testimonials.featured.imageUrl}
                alt={testimonials.featured.author}
                className="w-24 h-24 rounded-full object-cover border-4 border-accent/20"
              />
            </div>
            <div className="flex-1">
              <Quote size={40} className="text-accent/30 mb-4" />
              <p className="text-lg md:text-xl text-text leading-relaxed mb-6 font-light">
                {testimonials.featured.quote}
              </p>
              <div>
                <div className="font-semibold text-primary text-lg">
                  {testimonials.featured.author}
                </div>
                <div className="text-sm text-text-muted">
                  {testimonials.featured.role}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.list.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 border border-border hover:shadow-card-hover transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <Quote size={32} className="text-accent/30 mb-4" />
              <p className="text-text leading-relaxed mb-6">
                {testimonial.quote}
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-semibold text-primary">
                  {testimonial.author}
                </div>
                <div className="text-sm text-text-muted">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
