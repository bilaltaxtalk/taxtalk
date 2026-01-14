'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/hooks/useGSAP';
import { 
  Upload, 
  Search, 
  Send, 
  FileCheck,
  ChevronRight
} from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Upload,
    title: 'Document Collection',
    shortTitle: 'Collect',
    description: 'Share your financial documents securely through our portal. We accept salary slips, bank statements, investment proofs, and business records.',
    details: [
      'Secure document upload portal',
      'Checklist of required documents',
      'WhatsApp & email support',
      'Data encryption & privacy'
    ]
  },
  {
    id: 2,
    icon: Search,
    title: 'Analysis & Planning',
    shortTitle: 'Analyze',
    description: 'Our experts review your documents, identify tax-saving opportunities, and create a personalized tax strategy for maximum compliance and savings.',
    details: [
      'Income & expense analysis',
      'Tax liability calculation',
      'Deduction optimization',
      'Custom tax strategy'
    ]
  },
  {
    id: 3,
    icon: Send,
    title: 'Filing & Submission',
    shortTitle: 'File',
    description: 'We prepare and file your returns with FBR, SECP, and relevant provincial authorities, ensuring accuracy and timely submission.',
    details: [
      'Return preparation',
      'FBR IRIS portal filing',
      'Provincial tax submissions',
      'Payment coordination'
    ]
  },
  {
    id: 4,
    icon: FileCheck,
    title: 'Compliance Report',
    shortTitle: 'Report',
    description: 'Receive a comprehensive compliance report with filed documents, acknowledgments, and recommendations for the next tax year.',
    details: [
      'Filing acknowledgments',
      'Tax certificates',
      'Year-end report',
      'Future recommendations'
    ]
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo('.process-header',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-header',
            start: 'top 80%',
          }
        }
      );

      // Step buttons stagger animation
      gsap.fromTo('.step-button',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.steps-container',
            start: 'top 80%',
          }
        }
      );

      // Content panel animation
      gsap.fromTo('.content-panel',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.content-panel',
            start: 'top 80%',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate content change
  useEffect(() => {
    if (!contentRef.current) return;

    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
    );
  }, [activeStep]);

  const StepIcon = steps[activeStep].icon;

  return (
    <section ref={sectionRef} id="process" className="py-24 px-6 relative">
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="process-header text-center mb-16 opacity-0">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">How It Works</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Simple 4-Step Process
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            We&apos;ve streamlined the tax filing process to make it effortless for you.
          </p>
        </div>

        {/* Process Tabs */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Tabs */}
          <div className="steps-container space-y-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`step-button w-full text-left p-4 rounded-xl transition-all flex items-center gap-4 opacity-0 ${
                  activeStep === index 
                    ? 'bg-accent/10 border border-accent/30' 
                    : 'bg-card-bg border border-border hover:border-accent/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activeStep === index ? 'bg-accent' : 'bg-white/5'
                }`}>
                  <step.icon className={`w-5 h-5 ${activeStep === index ? 'text-white' : 'text-muted'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${activeStep === index ? 'text-accent' : 'text-muted'}`}>
                      Step {step.id}
                    </span>
                  </div>
                  <h4 className={`font-semibold ${activeStep === index ? 'text-foreground' : 'text-muted'}`}>
                    {step.title}
                  </h4>
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${
                  activeStep === index ? 'text-accent rotate-90' : 'text-muted'
                }`} />
              </button>
            ))}
          </div>

          {/* Content Panel */}
          <div className="content-panel card-hover bg-card-bg rounded-2xl p-8 min-h-[400px] opacity-0">
            <div ref={contentRef}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <StepIcon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <span className="text-accent text-sm font-medium">Step {steps[activeStep].id}</span>
                  <h3 className="text-2xl font-bold text-foreground">{steps[activeStep].title}</h3>
                </div>
              </div>

              <p className="text-muted text-lg leading-relaxed mb-8">
                {steps[activeStep].description}
              </p>

              <div className="space-y-3">
                {steps[activeStep].details.map((detail, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <span className="text-foreground">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
