'use client';

import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

export default function Effects() {
  return (
    <EffectComposer disableNormalPass>
      <Bloom 
        mipmapBlur 
        intensity={1.0} 
        luminanceThreshold={0.5} 
        luminanceSmoothing={0.9} 
      />
      <Noise opacity={0.02} />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
    </EffectComposer>
  );
}
