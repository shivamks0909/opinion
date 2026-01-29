
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const DataNodes: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const count = 40;
  const particlesPosition = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} position={[particlesPosition[i * 3], particlesPosition[i * 3 + 1], particlesPosition[i * 3 + 2]]}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshStandardMaterial color="#10b981" transparent opacity={0.6} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[2.5, 64, 64]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.03} />
      </mesh>
    </group>
  );
};

const Hero3D: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 64, 64]} position={[1.5, 0.5, -2]}>
            <MeshDistortMaterial
              color="#d1fae5"
              attach="material"
              distort={0.4}
              speed={1.5}
              roughness={0.2}
            />
          </Sphere>
        </Float>

        <DataNodes />
      </Canvas>
    </div>
  );
};

export default Hero3D;
