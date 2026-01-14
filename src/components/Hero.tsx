'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGSAP';
import { ArrowRight, Shield, TrendingUp, FileCheck } from 'lucide-react';
import { HeroScene } from './three';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Badge animation
      gsap.fromTo('.hero-badge',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );

      // Heading animation
      gsap.fromTo('.hero-heading',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' }
      );

      // Subtitle animation
      gsap.fromTo('.hero-subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      );

      // CTA buttons animation
      gsap.fromTo('.hero-cta',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
      );

      // Trust badges animation
      gsap.fromTo('.hero-badges',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power3.out' }
      );

      // Scroll indicator animation
      gsap.fromTo('.scroll-indicator',
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1, ease: 'power2.out' }
      );

      // Scroll indicator bounce
      gsap.to('.scroll-dot', {
        y: 12,
        duration: 0.75,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glow effects */}
      <div className="glow-effect" />
      <div className="glow-orb w-[500px] h-[500px] bg-accent/30 -top-48 left-1/4" />
      <div className="glow-orb w-[400px] h-[400px] bg-accent-light/20 top-1/4 right-1/4 animation-delay-2000" />
      
      {/* 3D Interactive Hero Scene */}
      <HeroScene />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 opacity-0">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-muted text-sm">FBR & Provincial Tax Experts</span>
        </div>

        {/* Main Heading */}
        <h1 className="hero-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 opacity-0">
          <span className="text-foreground">The Modern Standard for</span>
          <br />
          <span className="gradient-text">Tax Consultation</span>
          <span className="text-foreground"> in Pakistan</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-0">
          Expert tax advisory services for individuals and businesses. 
          We handle FBR filings, SECP compliance, and provincial tax matters 
          so you can focus on what matters most.
        </p>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0">
          <a
            href="#contact"
            className="btn-glow group flex items-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-full text-lg font-medium transition-all"
          >
            Get Free Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            className="flex items-center gap-2 border border-border hover:border-accent/50 text-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:bg-white/5"
          >
            Explore Services
          </a>
        </div>

        {/* Trust Badges */}
        <div className="hero-badges flex flex-wrap items-center justify-center gap-8 opacity-0">
          <div className="flex items-center gap-3 text-muted">
            <Shield className="w-5 h-5 text-accent" />
            <span className="text-sm">100% Compliance Guaranteed</span>
          </div>
          <div className="flex items-center gap-3 text-muted">
            <FileCheck className="w-5 h-5 text-accent" />
            <span className="text-sm">500+ Clients Served</span>
          </div>
          <div className="flex items-center gap-3 text-muted">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span className="text-sm">Tax Savings Maximized</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollIndicatorRef} className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0">
        <div className="w-6 h-10 border-2 border-muted/50 rounded-full flex justify-center pt-2">
          <div className="scroll-dot w-1.5 h-1.5 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
}
