'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGSAP';
import { 
  FileText, 
  Building2, 
  Landmark, 
  Wallet, 
  Globe, 
  Users,
  ArrowUpRight
} from 'lucide-react';
import { FloatingElements } from './three';

const services = [
  {
    icon: FileText,
    title: 'Income Tax Filing',
    description: 'Complete tax return preparation and filing for individuals, salaried persons, and freelancers.',
    features: ['Annual Returns', 'Wealth Statement', 'Asset Declaration']
  },
  {
    icon: Building2,
    title: 'Sales Tax Registration',
    description: 'GST registration, monthly returns, and compliance management for businesses.',
    features: ['FBR Registration', 'Monthly Returns', 'Input Adjustment']
  },
  {
    icon: Landmark,
    title: 'SECP Compliance',
    description: 'Company incorporation, annual filings, and regulatory compliance with SECP.',
    features: ['Company Formation', 'Annual Returns', 'Director Filings']
  },
  {
    icon: Wallet,
    title: 'Wealth Statements',
    description: 'Comprehensive wealth reconciliation and personal asset statement preparation.',
    features: ['Asset Valuation', 'Reconciliation', 'FBR Compliance']
  },
  {
    icon: Globe,
    title: 'Provincial Taxes',
    description: 'Punjab, Sindh, KPK, and Balochistan provincial tax registrations and filings.',
    features: ['PRA/SRB/KPRA', 'Professional Tax', 'Property Tax']
  },
  {
    icon: Users,
    title: 'Corporate Advisory',
    description: 'Strategic tax planning and advisory for businesses to optimize tax efficiency.',
    features: ['Tax Planning', 'Audit Support', 'Restructuring']
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.services-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-header',
            start: 'top 80%',
          }
        }
      );

      // Cards stagger animation
      gsap.fromTo('.service-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="py-24 px-6 relative">
      <FloatingElements section="services" />
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="services-header text-center mb-16 opacity-0">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Comprehensive Tax Services
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            From individual filers to large corporations, we provide end-to-end 
            tax solutions tailored to Pakistan&apos;s regulatory landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card card-hover group bg-card-bg rounded-2xl p-6 relative overflow-hidden opacity-0"
            >
              {/* Corner accent */}
              <div className="absolute top-4 right-4 w-8 h-8 border border-border rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4 text-accent" />
              </div>

              {/* Icon */}
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-white/5 text-muted rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
