'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Calculator Icon - Large and glowing
function CalculatorIcon({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2 + rotation;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    ref.current.position.x = position[0] + pointer.x * 0.4;
    ref.current.position.y = position[1] + pointer.y * 0.4 + Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={ref} position={position} scale={0.5}>
        {/* Calculator body */}
        <mesh>
          <boxGeometry args={[1.2, 1.8, 0.25]} />
          <meshStandardMaterial 
            color="#4F81FF" 
            transparent 
            opacity={0.85} 
            emissive="#4F81FF"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Screen */}
        <mesh position={[0, 0.5, 0.14]}>
          <boxGeometry args={[0.95, 0.4, 0.03]} />
          <meshStandardMaterial color="#0a1628" transparent opacity={0.95} />
        </mesh>
        {/* Buttons grid */}
        {[...Array(12)].map((_, i) => (
          <mesh key={i} position={[-0.3 + (i % 3) * 0.3, 0.05 - Math.floor(i / 3) * 0.25, 0.14]}>
            <boxGeometry args={[0.22, 0.18, 0.06]} />
            <meshStandardMaterial 
              color="#6B9BFF" 
              transparent 
              opacity={0.9}
              emissive="#6B9BFF"
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// Document/Tax Form Icon
function DocumentIcon({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.15 + rotation;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    ref.current.position.x = position[0] + pointer.x * 0.35;
    ref.current.position.y = position[1] + pointer.y * 0.35 + Math.sin(state.clock.elapsedTime * 0.6) * 0.18;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group ref={ref} position={position} scale={0.45}>
        {/* Document base */}
        <mesh>
          <boxGeometry args={[1.4, 1.9, 0.08]} />
          <meshStandardMaterial 
            color="#ffffff" 
            transparent 
            opacity={0.25}
            emissive="#4F81FF"
            emissiveIntensity={0.15}
          />
        </mesh>
        {/* Header */}
        <mesh position={[0, 0.7, 0.05]}>
          <boxGeometry args={[1.2, 0.2, 0.02]} />
          <meshStandardMaterial color="#4F81FF" transparent opacity={0.8} emissive="#4F81FF" emissiveIntensity={0.4} />
        </mesh>
        {/* Text lines */}
        {[0.35, 0.1, -0.15, -0.4, -0.65].map((y, i) => (
          <mesh key={i} position={[0, y, 0.05]}>
            <boxGeometry args={[1 - i * 0.1, 0.08, 0.02]} />
            <meshStandardMaterial color="#6B9BFF" transparent opacity={0.4 + i * 0.08} />
          </mesh>
        ))}
        {/* Corner fold */}
        <mesh position={[0.55, 0.8, 0.05]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.35, 0.35, 0.08]} />
          <meshStandardMaterial color="#4F81FF" transparent opacity={0.6} emissive="#4F81FF" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

// Currency/Coin Icon (PKR Rupee symbol)
function CoinIcon({ position, symbol = '₨', rotation = 0 }: { position: [number, number, number], symbol?: string, rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.5 + rotation;
    ref.current.position.x = position[0] + pointer.x * 0.25;
    ref.current.position.y = position[1] + pointer.y * 0.25 + Math.sin(state.clock.elapsedTime) * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
      <group ref={ref} position={position} scale={0.6}>
        {/* Coin outer ring */}
        <mesh>
          <torusGeometry args={[0.35, 0.08, 16, 32]} />
          <meshStandardMaterial 
            color="#FFD700" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#FFD700"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Coin center */}
        <mesh>
          <cylinderGeometry args={[0.28, 0.28, 0.06, 32]} />
          <meshStandardMaterial 
            color="#FFA500" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#FFA500"
            emissiveIntensity={0.2}
          />
        </mesh>
        {/* Inner detail ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.18, 0.02, 8, 24]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

// Bar Chart Icon
function ChartIcon({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.18 + rotation;
    ref.current.position.x = position[0] + pointer.x * 0.3;
    ref.current.position.y = position[1] + pointer.y * 0.3 + Math.sin(state.clock.elapsedTime * 0.7) * 0.15;
  });

  const barHeights = [0.4, 0.7, 0.5, 1.0, 0.8];
  const barColors = ['#4F81FF', '#6B9BFF', '#4F81FF', '#10B981', '#6B9BFF'];

  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.45}>
      <group ref={ref} position={position} scale={0.5}>
        {/* Chart frame */}
        <mesh position={[0, 0.1, -0.1]}>
          <boxGeometry args={[1.8, 1.5, 0.05]} />
          <meshStandardMaterial color="#1a2744" transparent opacity={0.6} />
        </mesh>
        {/* Bars */}
        {barHeights.map((h, i) => (
          <mesh key={i} position={[-0.6 + i * 0.35, h / 2 - 0.35, 0]}>
            <boxGeometry args={[0.2, h, 0.15]} />
            <meshStandardMaterial 
              color={barColors[i]} 
              transparent 
              opacity={0.85}
              emissive={barColors[i]}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}
        {/* Trend arrow */}
        <mesh position={[0.3, 0.5, 0.1]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.8, 0.05, 0.05]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.65, 0.65, 0.1]} rotation={[0, 0, Math.PI / 4]}>
          <coneGeometry args={[0.08, 0.15, 4]} />
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

// Percent Symbol Icon
function PercentIcon({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.25 + rotation;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    ref.current.position.x = position[0] + pointer.x * 0.2;
    ref.current.position.y = position[1] + pointer.y * 0.2 + Math.sin(state.clock.elapsedTime * 0.9) * 0.12;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.55}>
      <group ref={ref} position={position} scale={0.5}>
        {/* Top circle */}
        <mesh position={[-0.2, 0.2, 0]}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial 
            color="#4F81FF" 
            transparent 
            opacity={0.9}
            emissive="#4F81FF"
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Bottom circle */}
        <mesh position={[0.2, -0.2, 0]}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial 
            color="#4F81FF" 
            transparent 
            opacity={0.9}
            emissive="#4F81FF"
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Slash */}
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.7, 0.1, 0.1]} />
          <meshStandardMaterial 
            color="#6B9BFF" 
            emissive="#6B9BFF"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Pie Chart Icon
function PieChartIcon({ position, rotation = 0 }: { position: [number, number, number], rotation?: number }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.1 + rotation;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    ref.current.position.x = position[0] + pointer.x * 0.25;
    ref.current.position.y = position[1] + pointer.y * 0.25 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.4}>
      <group ref={ref} position={position} scale={0.55}>
        {/* Main pie */}
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.12, 32, 1, false, 0, Math.PI * 1.3]} />
          <meshStandardMaterial 
            color="#4F81FF" 
            transparent 
            opacity={0.85}
            emissive="#4F81FF"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Slice */}
        <mesh rotation={[0, Math.PI * 1.3, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.12, 32, 1, false, 0, Math.PI * 0.7]} />
          <meshStandardMaterial 
            color="#10B981" 
            transparent 
            opacity={0.85}
            emissive="#10B981"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4F81FF" />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#6B9BFF" />
        <pointLight position={[0, 0, 8]} intensity={0.3} color="#ffffff" />
        
        {/* Calculators - spread across viewport */}
        <CalculatorIcon position={[-3.5, 2.2, -1]} rotation={0.5} />
        <CalculatorIcon position={[4, -1.8, -1.5]} rotation={1.8} />
        
        {/* Documents/Tax Forms */}
        <DocumentIcon position={[-2.8, -2, -0.8]} rotation={0.3} />
        <DocumentIcon position={[3.2, 2.5, -1.2]} rotation={1.2} />
        <DocumentIcon position={[-4.5, 0.5, -1]} rotation={2} />
        
        {/* Currency/Coins */}
        <CoinIcon position={[-1.5, 1.8, -0.5]} symbol="₨" rotation={0} />
        <CoinIcon position={[2, -0.8, -0.8]} symbol="$" rotation={0.8} />
        <CoinIcon position={[4.5, 1.2, -1]} symbol="₨" rotation={1.5} />
        <CoinIcon position={[-3.8, -1, -1.2]} symbol="$" rotation={0.3} />
        
        {/* Bar Charts */}
        <ChartIcon position={[0.8, 2.8, -0.8]} rotation={0.2} />
        <ChartIcon position={[-2, 0.3, -0.6]} rotation={0.8} />
        <ChartIcon position={[3.8, 0, -1]} rotation={1.4} />
        
        {/* Percent Symbols */}
        <PercentIcon position={[2.2, 1.5, -0.4]} rotation={0} />
        <PercentIcon position={[-1, -1.5, -0.5]} rotation={0.6} />
        <PercentIcon position={[4.8, -2.2, -0.8]} rotation={1.2} />
        
        {/* Pie Charts */}
        <PieChartIcon position={[1, -2.5, -0.6]} rotation={0.1} />
        <PieChartIcon position={[-4.2, 2, -0.9]} rotation={0.9} />
      </Canvas>
    </div>
  );
}
