'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';

// Animated sphere that responds to mouse
function InteractiveSphere() {
  const ref = useRef<THREE.Mesh>(null);
  const { mouse, viewport } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    
    // Smooth follow mouse
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      mouse.x * viewport.width * 0.3,
      0.05
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      mouse.y * viewport.height * 0.3,
      0.05
    );
    
    // Rotation
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={ref} args={[1, 64, 64]} position={[2, 0, 0]}>
        <MeshDistortMaterial
          color="#4F81FF"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Ring that orbits around
function OrbitingRing({ radius = 1.5, speed = 1 }: { radius?: number; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    ref.current.rotation.z = state.clock.elapsedTime * speed * 0.2;
  });

  return (
    <mesh ref={ref} position={[2, 0, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial 
        color="#6B9BFF" 
        transparent 
        opacity={0.5}
        emissive="#4F81FF"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}

// Small orbiting particles around the sphere
function OrbitingParticles({ count = 50 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.8 + Math.random() * 0.4;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
  });

  return (
    <points ref={ref} position={[2, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#8BB4FF"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none opacity-60">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#4F81FF" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#6B9BFF" />
        
        <InteractiveSphere />
        <OrbitingRing radius={1.6} speed={0.8} />
        <OrbitingRing radius={2} speed={0.5} />
        <OrbitingParticles count={80} />
      </Canvas>
    </div>
  );
}
