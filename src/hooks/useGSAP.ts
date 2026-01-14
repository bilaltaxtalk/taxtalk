'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

// Custom hook for scroll-triggered animations
export function useScrollAnimation(
  selector: string,
  animation: gsap.TweenVars = { opacity: 1, y: 0 },
  options: {
    start?: string;
    stagger?: number;
    from?: gsap.TweenVars;
  } = {}
) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(selector);
    if (elements.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0,
        y: 30,
        ...options.from,
        duration: 0.8,
        stagger: options.stagger || 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: options.start || 'top 80%',
          toggleActions: 'play none none none',
        },
        ...animation,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [selector, animation, options]);

  return containerRef;
}

// Hook for entrance animations (no scroll trigger)
export function useEntranceAnimation(delay: number = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: 'power3.out',
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return ref;
}
