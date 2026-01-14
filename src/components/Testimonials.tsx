'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGSAP';
import { Quote, MapPin, Building } from 'lucide-react';
import { FloatingElements } from './three';

const testimonials = [
  {
    quote: "TaxTalk made our corporate tax filing seamless. Their expertise in FBR matters saved us considerable time and money. Highly recommended for any business in Pakistan.",
    author: "Ahmed Khan",
    role: "CEO, TechStart Pvt Ltd",
    location: "Karachi"
  },
  {
    quote: "As a freelancer working with international clients, I was confused about tax obligations. TaxTalk not only filed my returns but also helped me understand the entire process.",
    author: "Fatima Rashid",
    role: "Software Developer",
    location: "Lahore"
  },
  {
    quote: "Their SME package is perfect for our textile business. Monthly GST returns are handled professionally, and the dedicated account manager is always accessible.",
    author: "Hassan Ali",
    role: "Director, Ali Textiles",
    location: "Faisalabad"
  }
];

const stats = [
  { value: '500+', label: 'Clients Served' },
  { value: '98%', label: 'Compliance Rate' },
  { value: '15+', label: 'Cities Covered' },
  { value: '10M+', label: 'Tax Savings (PKR)' }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.testimonials-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.testimonials-header',
            start: 'top 80%',
          }
        }
      );

      // Stats animation
      gsap.fromTo('.stat-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 80%',
          }
        }
      );

      // Testimonial cards stagger
      gsap.fromTo('.testimonial-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 80%',
          }
        }
      );

      // Integration badges
      gsap.fromTo('.integrations',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.integrations',
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 px-6 relative">
      <FloatingElements section="testimonials" />
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="testimonials-header text-center mb-16 opacity-0">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Trusted by Businesses Across Pakistan
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            See what our clients say about their experience with TaxTalk.
          </p>
        </div>

        {/* Stats */}
        <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item text-center opacity-0">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                {stat.value}
              </div>
              <div className="text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="testimonials-grid grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card card-hover bg-card-bg rounded-2xl p-6 opacity-0"
            >
              <Quote className="w-8 h-8 text-accent/30 mb-4" />
              <p className="text-foreground leading-relaxed mb-6">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-muted text-sm flex items-center gap-2">
                    <Building className="w-3 h-3" />
                    {testimonial.role}
                  </div>
                  <div className="text-muted text-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Integrations */}
        <div className="integrations mt-16 text-center opacity-0">
          <p className="text-muted text-sm mb-6">Integrated with Pakistan&apos;s tax authorities</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['FBR IRIS', 'PRA', 'SRB', 'KPRA', 'SECP'].map((platform, i) => (
              <div key={i} className="glass px-6 py-3 rounded-lg">
                <span className="text-foreground font-medium">{platform}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
