'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/hooks/useGSAP';
import { TrendingUp, TrendingDown, DollarSign, Percent, Building2, BarChart3 } from 'lucide-react';
import { FloatingElements } from './three';

const economicIndicators = [
  {
    name: 'GDP Growth Rate',
    value: '2.4%',
    change: '+1.1%',
    trend: 'up',
    icon: TrendingUp,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    name: 'Inflation Rate',
    value: '11.8%',
    change: '-17.2%',
    trend: 'down',
    icon: Percent,
    color: 'from-blue-500 to-blue-600'
  },
  {
    name: 'Tax Revenue',
    value: '₨9.4T',
    change: '+29%',
    trend: 'up',
    icon: DollarSign,
    color: 'from-violet-500 to-violet-600'
  },
  {
    name: 'Active Filers',
    value: '5.2M',
    change: '+18%',
    trend: 'up',
    icon: Building2,
    color: 'from-amber-500 to-amber-600'
  }
];

// Pakistan Tax Revenue Data (in Trillion PKR)
const taxRevenueData = [
  { year: '2019', revenue: 4.4, target: 5.5 },
  { year: '2020', revenue: 3.9, target: 5.2 },
  { year: '2021', revenue: 4.7, target: 4.9 },
  { year: '2022', revenue: 6.1, target: 7.0 },
  { year: '2023', revenue: 7.2, target: 9.2 },
  { year: '2024', revenue: 9.4, target: 9.4 },
];

const maxRevenue = 12;

export default function EconomyInsights() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.economy-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.economy-header',
            start: 'top 80%',
          }
        }
      );

      // Indicator cards stagger
      gsap.fromTo('.indicator-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.indicators-grid',
            start: 'top 80%',
          }
        }
      );

      // Chart container
      gsap.fromTo('.chart-container',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.chart-container',
            start: 'top 80%',
          }
        }
      );

      // Bar animations
      gsap.fromTo('.revenue-bar',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bars-container',
            start: 'top 80%',
          }
        }
      );

      gsap.fromTo('.target-bar',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bars-container',
            start: 'top 80%',
          }
        }
      );

      // Insight cards
      gsap.fromTo('.insight-card',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.insights-grid',
            start: 'top 85%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="economy" className="py-24 px-6 relative">
      <FloatingElements section="economy" />
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="economy-header text-center mb-16 opacity-0">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">Economic Insights</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Pakistan&apos;s Economic Landscape
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Stay informed with the latest economic indicators and tax revenue trends shaping Pakistan&apos;s fiscal future.
          </p>
        </div>

        {/* Economic Indicators Grid */}
        <div className="indicators-grid grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {economicIndicators.map((indicator, index) => (
            <div
              key={index}
              className="indicator-card bg-card-bg border border-border rounded-xl p-5 card-hover opacity-0"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${indicator.color} flex items-center justify-center mb-3`}>
                <indicator.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-muted text-sm mb-1">{indicator.name}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">{indicator.value}</span>
                <span className={`text-xs font-medium ${indicator.trend === 'up' ? 'text-emerald-400' : 'text-blue-400'}`}>
                  {indicator.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tax Revenue Chart */}
        <div className="chart-container bg-card-bg border border-border rounded-2xl p-6 md:p-8 opacity-0">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-accent" />
                <h3 className="text-xl font-bold text-foreground">Tax Revenue Collection</h3>
              </div>
              <p className="text-muted text-sm">FBR annual tax collection vs targets (Trillion PKR)</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-accent to-blue-500" />
                <span className="text-muted">Collected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <span className="text-muted">Target</span>
              </div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="relative h-64 md:h-80">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-right pr-2">
              {[12, 9, 6, 3, 0].map((val) => (
                <span key={val} className="text-muted text-xs">{val}T</span>
              ))}
            </div>
            
            {/* Grid lines */}
            <div className="absolute left-12 right-0 top-0 bottom-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="absolute w-full h-px bg-border/50" style={{ top: `${i * 25}%` }} />
              ))}
            </div>

            {/* Bars */}
            <div ref={barsRef} className="bars-container absolute left-12 right-0 top-0 bottom-8 flex items-end justify-around px-2">
              {taxRevenueData.map((data, index) => {
                const revenueHeight = (data.revenue / maxRevenue) * 100;
                const targetHeight = (data.target / maxRevenue) * 100;
                
                return (
                  <div
                    key={data.year}
                    className="relative flex items-end justify-center gap-1 w-full max-w-16 h-full"
                    onMouseEnter={() => setHoveredBar(index)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Target bar (background) */}
                    <div
                      className="target-bar w-4 md:w-6 rounded-t-md bg-white/10 origin-bottom"
                      style={{ height: `${targetHeight}%` }}
                    />
                    {/* Revenue bar */}
                    <div
                      className="revenue-bar w-4 md:w-6 rounded-t-md bg-gradient-to-t from-accent to-blue-400 relative origin-bottom"
                      style={{ height: `${revenueHeight}%` }}
                    >
                      {/* Tooltip */}
                      {hoveredBar === index && (
                        <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-border rounded-lg px-3 py-2 text-xs whitespace-nowrap z-10">
                          <p className="text-foreground font-medium">₨{data.revenue}T collected</p>
                          <p className="text-muted">Target: ₨{data.target}T</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* X-axis labels */}
            <div className="absolute left-12 right-0 bottom-0 flex justify-around px-2">
              {taxRevenueData.map((data) => (
                <span key={data.year} className="text-muted text-xs md:text-sm font-medium w-full max-w-16 text-center">
                  {data.year}
                </span>
              ))}
            </div>
          </div>

          {/* Chart Footer */}
          <div className="mt-8 pt-6 border-t border-border/50 grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <p className="text-muted text-sm mb-1">5-Year Growth</p>
              <p className="text-2xl font-bold text-emerald-400">+114%</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <p className="text-muted text-sm mb-1">2024 Target Achievement</p>
              <p className="text-2xl font-bold text-accent">100%</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl">
              <p className="text-muted text-sm mb-1">Projected 2025</p>
              <p className="text-2xl font-bold text-foreground">₨11.2T</p>
            </div>
          </div>
        </div>

        {/* Insight Cards */}
        <div className="insights-grid grid md:grid-cols-2 gap-6 mt-8">
          <div className="insight-card bg-gradient-to-br from-accent/10 to-transparent border border-accent/20 rounded-xl p-6 opacity-0">
            <h4 className="text-lg font-bold text-foreground mb-2">Why File Your Taxes?</h4>
            <p className="text-muted text-sm leading-relaxed">
              Active filers in Pakistan enjoy benefits including lower withholding tax rates, eligibility for bank loans, 
              property purchases, and contributing to national development. Join 5.2 million+ active filers today.
            </p>
          </div>
          
          <div className="insight-card bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-xl p-6 opacity-0">
            <h4 className="text-lg font-bold text-foreground mb-2">Economic Outlook</h4>
            <p className="text-muted text-sm leading-relaxed">
              With inflation decreasing to single digits and GDP growth recovering, Pakistan&apos;s economy shows positive 
              momentum. Tax compliance plays a crucial role in sustaining this growth trajectory.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
