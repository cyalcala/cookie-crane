'use client';

import { EffectComposer, Bloom, Noise, Vignette, RealisticBloom } from '@react-three/postprocessing';

export default function Effects() {
  return (
    <EffectComposer disableNormalPass>
      <RealisticBloom 
        intensity={1.5} 
        luminanceThreshold={0.5} 
        luminanceSmoothing={0.9} 
      />
      <Bloom 
        mipmapBlur 
        intensity={0.5} 
        luminanceThreshold={0.9} 
      />
      <Noise opacity={0.02} />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
    </EffectComposer>
  );
}
