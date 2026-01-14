'use client';

import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with Three.js
const ThreeBackground = dynamic(() => import('./ThreeBackground'), {
  ssr: false,
  loading: () => null,
});

const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => null,
});

const FloatingElements = dynamic(() => import('./FloatingElements'), {
  ssr: false,
  loading: () => null,
});

export { ThreeBackground, HeroScene, FloatingElements };
