'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/hooks/useGSAP';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#economy', label: 'Economy' },
  { href: '#testimonials', label: 'Testimonials' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navbar entrance animation
  useEffect(() => {
    if (!navRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current,
        { y: -100, opacity: 0, xPercent: -50 },
        { y: 0, opacity: 1, xPercent: -50, duration: 0.6, ease: 'power3.out' }
      );
    });
    
    return () => ctx.revert();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return;
    
    if (isMobileMenuOpen) {
      gsap.fromTo(mobileMenuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [isMobileMenuOpen]);

  return (
    <nav
      ref={navRef}
      style={{ opacity: 0, transform: 'translate(-50%, -100px)' }}
      className={`fixed top-4 left-1/2 z-50 transition-[width,max-width] duration-300 ${
        isScrolled ? 'w-[95%] max-w-4xl' : 'w-[90%] max-w-5xl'
      }`}
    >
      <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <Image
            src="/logo.jpg"
            alt="TaxTalks Logo"
            width={120}
            height={40}
            className="h-10 w-auto"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted hover:text-foreground transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="btn-glow bg-accent hover:bg-accent-light text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all"
          >
            Free Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-foreground p-2"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="md:hidden glass rounded-2xl mt-2 p-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-3 text-muted hover:text-foreground transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block mt-2 bg-accent hover:bg-accent-light text-white px-5 py-3 rounded-full text-sm font-medium text-center transition-all"
          >
            Free Consultation
          </a>
        </div>
      )}
    </nav>
  );
}
