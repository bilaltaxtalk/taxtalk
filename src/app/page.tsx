'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Process from '@/components/Process';
import EconomyInsights from '@/components/EconomyInsights';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import { ThreeBackground } from '@/components/three';

export default function Home() {
  return (
    <main className="relative">
      {/* 3D Particle Background */}
      <ThreeBackground />
      
      {/* Background glow effect */}
      <div className="glow-effect" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Sections */}
      <Hero />
      <Services />
      <Process />
      <EconomyInsights />
      <Testimonials />
      <Footer />
    </main>
  );
}
