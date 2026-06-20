import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export function CTASection() {
  const { cta } = siteContent;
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
    <section id="cta" ref={sectionRef} className="bg-primary text-white py-20 md:py-28 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block text-xs uppercase tracking-widest text-accent mb-4">
            {cta.overline}
          </span>
          <h2 className="font-serif font-semibold text-4xl md:text-5xl leading-tight mb-6 whitespace-pre-line">
            {cta.headline}
          </h2>
          <p className="text-lg text-surface leading-relaxed max-w-2xl mx-auto">
            {cta.subtext}
          </p>
        </div>

        {/* Contact Options */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${cta.contact.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent hover:bg-accent-dark text-white rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-accent-glow group"
          >
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <MessageCircle size={28} />
            </div>
            <div>
              <div className="font-semibold mb-1">WhatsApp</div>
              <div className="text-sm opacity-90">{cta.contact.whatsapp}</div>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${cta.contact.phone}`}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105 border border-white/20 group"
          >
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Phone size={28} />
            </div>
            <div>
              <div className="font-semibold mb-1">お電話</div>
              <div className="text-sm opacity-90">{cta.contact.phone}</div>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${cta.contact.email}`}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105 border border-white/20 group"
          >
            <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Mail size={28} />
            </div>
            <div>
              <div className="font-semibold mb-1">メール</div>
              <div className="text-sm opacity-90">{cta.contact.email}</div>
            </div>
          </a>
        </div>

        {/* Hours */}
        <div
          className={`flex items-center justify-center gap-2 text-surface text-sm transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          <Clock size={16} />
          <span>{cta.hours}</span>
        </div>
      </div>
    </section>
  );
}
