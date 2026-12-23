import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, ContactShadows, Float, OrbitControls, useGLTF } from '@react-three/drei';
import type { Group } from 'three';

interface CharmModel3DProps {
  modelPath: string;
}

const LoadedModel: React.FC<{ modelPath: string }> = ({ modelPath }) => {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF(modelPath);
  const cloned = useMemo(() => scene.clone(true), [scene]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.4}>
      <group ref={groupRef}>
        <Center>
          <primitive object={cloned} />
        </Center>
      </group>
    </Float>
  );
};

/**
 * Lazy-loaded Three.js 360° Charm Inspector.
 * Only mounted when CharmInspectorModal verifies a valid .glb binary header.
 */
const CharmModel3D: React.FC<CharmModel3DProps> = ({ modelPath }) => {
  return (
    <div className="h-56 w-full overflow-hidden rounded-2xl border border-gold/30 bg-[radial-gradient(circle_at_50%_35%,#1E2F52,#090F1C)]">
      <Canvas camera={{ position: [0, 0.4, 3.6], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#FFF3D6" />
        <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#2DD4BF" />
        <pointLight position={[0, -2, 3]} intensity={0.7} color="#F5B942" />
        <LoadedModel modelPath={modelPath} />
        <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={5} blur={2.4} far={3} />
        <OrbitControls enablePan={false} enableZoom={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

export default CharmModel3D;
