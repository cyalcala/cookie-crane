'use client';

import { useFrame } from '@react-three/fiber';
import { RigidBody, RapierRigidBody } from '@react-three/rapier';
import { useRef, useState, useEffect } from 'react';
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
    
    const moveX = (right ? 1 : 0) - (left ? 1 : 0);
    const moveZ = (backward ? 1 : 0) - (forward ? 1 : 0);

    if (moveX !== 0 || moveZ !== 0) {
      const speed = 5;
      const newX = Math.max(-4, Math.min(4, craneRef.current.translation().x + moveX * speed * delta));
      const newZ = Math.max(-4, Math.min(4, craneRef.current.translation().z + moveZ * speed * delta));
      
      craneRef.current.setNextKinematicTranslation({ x: newX, y: 8, z: newZ });
      armRef.current.setNextKinematicTranslation({ x: newX, y: 8, z: newZ });
      setClawPosition([newX, 8, newZ]);
    }

    if (drop) {
      setStatus('dropping');
    }
  });

  useEffect(() => {
    if (status === 'dropping' && craneRef.current) {
        gsap.to(armRef.current?.translation() || {}, {
            y: 2,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: function() {
                armRef.current?.setNextKinematicTranslation({ 
                    x: craneRef.current!.translation().x, 
                    y: (this as any).targets()[0].y, 
                    z: craneRef.current!.translation().z 
                });
            },
            onComplete: () => {
                setStatus('grabbing');
                setTimeout(() => {
                    gsap.to(armRef.current?.translation() || {}, {
                        y: 8,
                        duration: 1.5,
                        ease: "power2.inOut",
                        onUpdate: function() {
                           armRef.current?.setNextKinematicTranslation({ 
                               x: craneRef.current!.translation().x, 
                               y: (this as any).targets()[0].y, 
                               z: craneRef.current!.translation().z 
                           });
                        },
                        onComplete: () => {
                            gsap.to(craneRef.current!.translation(), {
                                x: 0,
                                z: 4,
                                duration: 1,
                                onUpdate: function() {
                                    const nextX = (this as any).targets()[0].x;
                                    const nextZ = (this as any).targets()[0].z;
                                    craneRef.current?.setNextKinematicTranslation({ x: nextX, y: 8, z: nextZ });
                                    armRef.current?.setNextKinematicTranslation({ x: nextX, y: 8, z: nextZ });
                                    setClawPosition([nextX, 8, nextZ]);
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
