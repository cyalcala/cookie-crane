'use client';

import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { useRef, useEffect } from 'react';
import { MeshStandardMaterial, Vector3 } from 'three';
import { useGameState } from '@/store/useGameState';
import { useKeyboardControls } from '@react-three/drei';
import gsap from 'gsap';
import AimingLaser from './AimingLaser';

export default function ClawRig() {
  const craneRef = useRef<RapierRigidBody>(null);
  const armRef = useRef<RapierRigidBody>(null);
  
  const status = useGameState((state) => state.status);
  const setStatus = useGameState((state) => state.setStatus);
  const clawPosition = useGameState((state) => state.clawPosition);
  const setClawPosition = useGameState((state) => state.setClawPosition);

  const [, getKeys] = useKeyboardControls();

  const chromeMaterial = new MeshStandardMaterial({
    color: '#ffffff',
    metalness: 1,
    roughness: 0,
  });

  const neonPinkMaterial = new MeshStandardMaterial({
    color: '#ff2d85',
    emissive: '#ff2d85',
    emissiveIntensity: 2,
  });

  // Handle Input / Movement
  useFrame((state, delta) => {
    if (!craneRef.current || !armRef.current || status !== 'idle') return;

    const { forward, backward, left, right, drop } = getKeys();
    
    // 1. Handle Keyboard Input
    const speed = 5;
    const moveX = (right ? 1 : 0) - (left ? 1 : 0);
    const moveZ = (backward ? 1 : 0) - (forward ? 1 : 0);

    if (moveX !== 0 || moveZ !== 0) {
      const newX = Math.max(-4, Math.min(4, craneRef.current.translation().x + moveX * speed * delta));
      const newZ = Math.max(-4, Math.min(4, craneRef.current.translation().z + moveZ * speed * delta));
      
      craneRef.current.setNextKinematicTranslation({ x: newX, y: 8, z: newZ });
      armRef.current.setNextKinematicTranslation({ x: newX, y: 8, z: newZ });
      setClawPosition([newX, 8, newZ]);
    } 
    // 2. Sync with Store (for Joystick / Store-driven Support)
    else {
      const targetPos = new Vector3(...clawPosition);
      const currentPos = craneRef.current.translation();
      
      // Calculate delta to move towards targetPos
      const dx = targetPos.x - currentPos.x;
      const dz = targetPos.z - currentPos.z;
      
      if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
          // Use a small lerp-like factor or just move directly if close
          const lerpFactor = 0.5; // Quick snap for responsiveness
          const nextX = currentPos.x + dx * lerpFactor;
          const nextZ = currentPos.z + dz * lerpFactor;
          
          craneRef.current.setNextKinematicTranslation({ x: nextX, y: 8, z: nextZ });
          armRef.current.setNextKinematicTranslation({ x: nextX, y: 8, z: nextZ });
      }
    }

    if (drop) {
      setStatus('dropping');
    }
  });

  useEffect(() => {
    if (status === 'dropping' && craneRef.current) {
    if (status === 'dropping' && craneRef.current && armRef.current) {
        const currentPos = craneRef.current.translation();
        const proxy = { y: 8 };
        
        gsap.to(proxy, {
            y: 2,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
                if (armRef.current && craneRef.current) {
                    armRef.current.setNextKinematicTranslation({ 
                        x: currentPos.x, 
                        y: proxy.y, 
                        z: currentPos.z 
                    });
                }
            },
            onComplete: () => {
                setStatus('grabbing');
                setTimeout(() => {
                    gsap.to(proxy, {
                        y: 8,
                        duration: 1.5,
                        ease: "power2.inOut",
                        onUpdate: () => {
                            if (armRef.current && craneRef.current) {
                                armRef.current.setNextKinematicTranslation({ 
                                    x: currentPos.x, 
                                    y: proxy.y, 
                                    z: currentPos.z 
                                });
                            }
                        },
                        onComplete: () => {
                            const returnPos = { x: currentPos.x, z: currentPos.z };
                            gsap.to(returnPos, {
                                x: 0,
                                z: 4,
                                duration: 1,
                                onUpdate: () => {
                                    if (craneRef.current && armRef.current) {
                                        craneRef.current.setNextKinematicTranslation({ x: returnPos.x, y: 8, z: returnPos.z });
                                        armRef.current.setNextKinematicTranslation({ x: returnPos.x, y: 8, z: returnPos.z });
                                        setClawPosition([returnPos.x, 8, returnPos.z]);
                                    }
                                },
                                onComplete: () => {
                                    setStatus('idle');
                                }
                            });
                        }
                    });
                }, 1000);
            }
        });
    }
    }
  }, [status, setStatus, setClawPosition]);

  return (
    <group>
      <AimingLaser />
      
      {/* Top Trolley */}
      <RigidBody ref={craneRef} type="kinematicPosition" colliders="cuboid">
        <mesh receiveShadow castShadow>
          <boxGeometry args={[1, 0.2, 1]} />
          <primitive object={chromeMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
          <boxGeometry args={[0.5, 0.05, 0.5]} />
          <primitive object={neonPinkMaterial} attach="material" />
        </mesh>
      </RigidBody>

      {/* Vertical Arm */}
      <RigidBody ref={armRef} type="kinematicPosition" colliders="cuboid">
        <mesh position={[0, -2, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 4]} />
          <primitive object={chromeMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -4, 0]} castShadow>
          <sphereGeometry args={[0.3, 16, 16]} />
          <primitive object={chromeMaterial} attach="material" />
        </mesh>
        <group position={[0, -4, 0]}>
            <mesh position={[0.4, -0.2, 0]} rotation={[0, 0, Math.PI/4]}>
                <boxGeometry args={[0.1, 0.5, 0.1]} />
                <primitive object={neonPinkMaterial} attach="material" />
            </mesh>
            <mesh position={[-0.4, -0.2, 0]} rotation={[0, 0, -Math.PI/4]}>
                <boxGeometry args={[0.1, 0.5, 0.1]} />
                <primitive object={neonPinkMaterial} attach="material" />
            </mesh>
        </group>
      </RigidBody>
    </group>
  );
}
