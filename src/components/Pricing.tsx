'use client';

import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Individual Filer',
    description: 'Perfect for salaried individuals and freelancers',
    price: '5,000',
    period: 'per filing',
    popular: false,
    features: [
      'Income Tax Return Filing',
      'Wealth Statement',
      'Asset Declaration',
      'FBR IRIS Filing',
      'Email Support',
      'Filing Acknowledgment'
    ]
  },
  {
    name: 'SME Package',
    description: 'For small and medium businesses',
    price: '25,000',
    period: 'per year',
    popular: true,
    features: [
      'Complete Tax Filing',
      'Sales Tax Registration',
      'Monthly GST Returns',
      'PRA/SRB Compliance',
      'Quarterly Tax Planning',
      'Dedicated Account Manager',
      'Priority Support',
      'Audit Assistance'
    ]
  },
  {
    name: 'Corporate Advisory',
    description: 'Enterprise-grade tax solutions',
    price: 'Custom',
    period: 'pricing',
    popular: false,
    features: [
      'Everything in SME Package',
      'SECP Annual Filings',
      'Corporate Tax Strategy',
      'Transfer Pricing',
      'International Tax',
      'Board Tax Advisory',
      'FBR Audit Representation',
      'Dedicated Tax Team'
    ]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 relative">
      <div className="section-divider mb-24" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase">Pricing</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Transparent Pricing
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-6 ${
                plan.popular 
                  ? 'bg-gradient-to-b from-accent/20 to-card-bg border-2 border-accent/50' 
                  : 'bg-card-bg border border-border card-hover'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 bg-accent text-white text-xs font-medium px-3 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Info */}
              <div className="text-center mb-6 pt-2">
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  {plan.price !== 'Custom' && <span className="text-muted text-lg">PKR</span>}
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                </div>
                <span className="text-muted text-sm">{plan.period}</span>
              </div>

              {/* CTA Button */}
              <a
                href="#contact"
                className={`block w-full py-3 rounded-full text-center font-medium transition-all mb-6 ${
                  plan.popular
                    ? 'btn-glow bg-accent hover:bg-accent-light text-white'
                    : 'border border-border hover:border-accent/50 text-foreground hover:bg-white/5'
                }`}
              >
                {plan.price === 'Custom' ? 'Contact Us' : 'Get Started'}
              </a>

              {/* Features */}
              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular ? 'bg-accent/20' : 'bg-white/5'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-accent' : 'text-muted'}`} />
                    </div>
                    <span className="text-muted text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
