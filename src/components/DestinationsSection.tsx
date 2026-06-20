import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function DestinationsSection() {
  const { destinations } = siteContent;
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
    <section id="destinations" ref={sectionRef} className="bg-surface py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs uppercase tracking-widest text-secondary mb-4">
            {destinations.overline}
          </span>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-primary leading-tight mb-6">
            {destinations.headline}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {destinations.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.places.map((place, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl h-[400px] transition-all duration-700 hover:scale-[1.02] ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2 lg:h-full' : ''
              } ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <img
                src={place.imageUrl}
                alt={`${place.name}, ${place.country}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-accent mb-3">
                  <MapPin size={16} />
                  <span className="text-sm font-medium">{place.country}</span>
                </div>
                <h3 className="font-serif font-semibold text-3xl md:text-4xl text-white mb-2">
                  {place.name}
                </h3>
                <p className="text-surface text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {place.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {place.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
