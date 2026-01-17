'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGSAP';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight, Facebook, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // CTA section animation
      gsap.fromTo('.footer-cta',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-cta',
            start: 'top 80%',
          }
        }
      );

      // Footer columns stagger
      gsap.fromTo('.footer-col',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-grid',
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} id="contact" className="py-24 px-6 relative">
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* CTA Section */}
        <div className="footer-cta glass rounded-3xl p-8 md:p-12 text-center mb-16 relative overflow-hidden opacity-0">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-accent/10 pointer-events-none" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 relative">
            Ready to Optimize Your Taxes?
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto mb-8 relative">
            Get a free consultation with our tax experts and discover how much you could save.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
            <a
              href="tel:+923281295453"
              className="btn-glow group flex items-center gap-2 bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-full text-lg font-medium transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Now: 0092-328-1295453
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:info@taxtalk.pk"
              className="flex items-center gap-2 border border-border hover:border-accent/50 text-foreground px-8 py-4 rounded-full text-lg font-medium transition-all hover:bg-white/5"
            >
              <Mail className="w-5 h-5" />
              info@taxtalk.pk
            </a>
          </div>
        </div>

        {/* Footer Links */}
        <div className="footer-grid grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="footer-col md:col-span-1 opacity-0">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.jpg"
                alt="TaxTalks Logo"
                width={140}
                height={50}
                className="h-12 w-auto"
              />
            </a>
            <p className="text-muted text-sm leading-relaxed mb-4">
              Know your tax, stay smart. Expert tax solutions for individuals and businesses in Pakistan.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61585399494001" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors">
                <Facebook className="w-5 h-5 text-muted hover:text-accent" />
              </a>
              <a href="https://www.instagram.com/bilalzamantaxtalks/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors">
                <Instagram className="w-5 h-5 text-muted hover:text-accent" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors">
                <Linkedin className="w-5 h-5 text-muted hover:text-accent" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="footer-col opacity-0">
            <h4 className="text-foreground font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {['Income Tax Filing', 'Sales Tax', 'SECP Compliance', 'Wealth Statements', 'Corporate Advisory'].map((item, i) => (
                <li key={i}>
                  <a href="#services" className="text-muted hover:text-foreground transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col opacity-0">
            <h4 className="text-foreground font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Our Process', 'Economy Insights', 'Testimonials', 'Careers'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-muted hover:text-foreground transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col opacity-0">
            <h4 className="text-foreground font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-accent" />
                <span>F-17, Block No. 8<br />Clifton, Karachi</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <Phone className="w-4 h-4 text-accent" />
                <span>0092-328-1295453</span>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <Mail className="w-4 h-4 text-accent" />
                <span>info@taxtalk.pk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © 2024 TaxTalk. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted hover:text-foreground text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted hover:text-foreground text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
