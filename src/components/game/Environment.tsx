'use client';

import { ContactShadows, Environment as DreiEnvironment, Stars } from '@react-three/drei';

export default function Environment() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      
      <ambientLight intensity={0.2} />
      
      <spotLight
        position={[10, 20, 10]}
        angle={0.15}
        penumbra={1}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Emissive Pink Bottom Light */}
      <rectAreaLight
        width={10}
        height={10}
        intensity={5}
        color="#ff2d85"
        position={[0, -2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* Glossy Reflections */}
      <DreiEnvironment preset="night" />

      <ContactShadows
        position={[0, -0.99, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
        far={4.5}
      />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </>
  );
}
