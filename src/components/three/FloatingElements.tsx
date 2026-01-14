'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Tax-related 3D icons represented as geometric shapes
function FloatingIcon({ 
  position, 
  shape = 'box',
  color = "#4F81FF",
  size = 0.3,
  rotationSpeed = 1
}: { 
  position: [number, number, number];
  shape?: 'box' | 'sphere' | 'octahedron' | 'tetrahedron' | 'torus';
  color?: string;
  size?: number;
  rotationSpeed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    
    ref.current.rotation.x = state.clock.elapsedTime * rotationSpeed * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * rotationSpeed * 0.4;
    
    // Subtle mouse influence
    ref.current.position.x = position[0] + mouse.x * 0.1;
    ref.current.position.y = position[1] + mouse.y * 0.1;
  });

  const getGeometry = () => {
    switch (shape) {
      case 'sphere':
        return <sphereGeometry args={[size, 32, 32]} />;
      case 'octahedron':
        return <octahedronGeometry args={[size, 0]} />;
      case 'tetrahedron':
        return <tetrahedronGeometry args={[size, 0]} />;
      case 'torus':
        return <torusGeometry args={[size, size * 0.4, 16, 32]} />;
      default:
        return <boxGeometry args={[size, size, size]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        {getGeometry()}
        <meshStandardMaterial 
          color={color} 
          transparent 
          opacity={0.6}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
    </Float>
  );
}

interface FloatingElementsProps {
  section: 'services' | 'process' | 'economy' | 'testimonials';
}

export default function FloatingElements({ section }: FloatingElementsProps) {
  // Different configurations for different sections
  const configs = {
    services: [
      { position: [-3, 1, -2] as [number, number, number], shape: 'octahedron' as const, color: '#4F81FF' },
      { position: [3, -1, -1] as [number, number, number], shape: 'box' as const, color: '#6B9BFF' },
      { position: [-2, -2, -1.5] as [number, number, number], shape: 'tetrahedron' as const, color: '#3A6FE8' },
    ],
    process: [
      { position: [3, 1.5, -2] as [number, number, number], shape: 'torus' as const, color: '#4F81FF' },
      { position: [-3, -1, -1] as [number, number, number], shape: 'sphere' as const, color: '#6B9BFF' },
      { position: [2, -1.5, -1.5] as [number, number, number], shape: 'octahedron' as const, color: '#3A6FE8' },
    ],
    economy: [
      { position: [-2.5, 1.5, -2] as [number, number, number], shape: 'box' as const, color: '#10B981' },
      { position: [2.5, 0.5, -1] as [number, number, number], shape: 'octahedron' as const, color: '#4F81FF' },
      { position: [-1.5, -1.5, -1.5] as [number, number, number], shape: 'sphere' as const, color: '#6B9BFF' },
      { position: [3, -1.5, -2] as [number, number, number], shape: 'tetrahedron' as const, color: '#10B981' },
    ],
    testimonials: [
      { position: [3, 1, -2] as [number, number, number], shape: 'sphere' as const, color: '#4F81FF' },
      { position: [-3, 0.5, -1.5] as [number, number, number], shape: 'torus' as const, color: '#6B9BFF' },
      { position: [2, -1.5, -1] as [number, number, number], shape: 'octahedron' as const, color: '#3A6FE8' },
    ],
  };

  const elements = configs[section] || configs.services;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -1 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#4F81FF" />
        
        {elements.map((el, i) => (
          <FloatingIcon
            key={i}
            position={el.position}
            shape={el.shape}
            color={el.color}
            size={0.25}
            rotationSpeed={0.5 + i * 0.2}
          />
        ))}
      </Canvas>
    </div>
  );
}
