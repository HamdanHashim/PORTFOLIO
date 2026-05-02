"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function MorphSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.18;
    ref.current.rotation.x = Math.sin(t * 0.15) * 0.15;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.6}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#1f5fe0"
          emissive="#0a1f5c"
          emissiveIntensity={0.6}
          roughness={0.18}
          metalness={0.55}
          distort={0.45}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

function InnerCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = -t * 0.4;
    ref.current.rotation.z = t * 0.25;
  });

  return (
    <mesh ref={ref} scale={0.85}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#7cb8ff"
        emissive="#2f7bff"
        emissiveIntensity={1.4}
        wireframe
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

function OrbitRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.2) * 0.1;
    ref.current.rotation.z = t * 0.1;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.6, 0.012, 16, 256]} />
      <meshBasicMaterial color="#5aa9ff" transparent opacity={0.35} />
    </mesh>
  );
}

function Particles() {
  const positions = useMemo(() => {
    const arr = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      const r = 3.2 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        color="#9cc5ff"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#03060f"]} />
      <fog attach="fog" args={["#03060f", 6, 12]} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#9cc5ff" />
      <pointLight position={[-4, -2, -3]} intensity={1.6} color="#1f5fe0" />
      <pointLight position={[3, -3, 2]} intensity={0.9} color="#7cb8ff" />

      <Suspense fallback={null}>
        <MorphSphere />
        <InnerCore />
        <OrbitRing />
        <Particles />
        <Sparkles count={80} scale={[8, 8, 8]} size={2} speed={0.4} color="#7cb8ff" />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
