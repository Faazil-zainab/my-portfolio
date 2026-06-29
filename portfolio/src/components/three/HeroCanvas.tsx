"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Sphere,
  Torus,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/* ---------------- Particle starfield ---------------- */
function Particles({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#7B61FF"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ---------------- Orbiting neuron nodes ---------------- */
function Neurons({ count = 18 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    const out: { pos: [number, number, number]; scale: number; color: string }[] =
      [];
    const palette = ["#00E5FF", "#7B61FF", "#00FFA3"];
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      out.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        scale: 0.04 + Math.random() * 0.06,
        color: palette[i % palette.length],
      });
    }
    return out;
  }, [count]);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y -= delta * 0.18;
  });

  return (
    <group ref={group}>
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos} scale={n.scale}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color={n.color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- AI Brain core ---------------- */
function Brain() {
  const inner = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (wire.current) {
      wire.current.rotation.y += delta * 0.12;
      wire.current.rotation.x += delta * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.16;
    }
  });

  return (
    <group>
      {/* distorted glowing core */}
      <Sphere ref={inner} args={[1.25, 64, 64]}>
        <MeshDistortMaterial
          color="#00E5FF"
          emissive="#0a3d52"
          roughness={0.15}
          metalness={0.9}
          distort={0.4}
          speed={1.6}
          envMapIntensity={1}
        />
      </Sphere>

      {/* wireframe shell */}
      <Icosahedron ref={wire} args={[1.85, 2]}>
        <meshBasicMaterial
          color="#7B61FF"
          wireframe
          transparent
          opacity={0.35}
          toneMapped={false}
        />
      </Icosahedron>

      {/* orbital rings */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.6}>
        <Torus args={[2.5, 0.012, 16, 100]} rotation={[Math.PI / 2.2, 0, 0]}>
          <meshBasicMaterial color="#00FFA3" toneMapped={false} />
        </Torus>
        <Torus args={[2.85, 0.01, 16, 100]} rotation={[Math.PI / 1.6, 0.4, 0]}>
          <meshBasicMaterial color="#00E5FF" toneMapped={false} />
        </Torus>
      </Float>

      <Neurons />
    </group>
  );
}

/* ---------------- Scene rig (mouse parallax) ---------------- */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.5,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.35,
      0.04
    );
  });
  return <group ref={group}>{children}</group>;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#00E5FF" />
      <pointLight position={[-5, -3, 2]} intensity={30} color="#7B61FF" />
      <pointLight position={[0, 4, -5]} intensity={25} color="#00FFA3" />
    </>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <Lights />
        <Rig>
          <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
            <Brain />
          </Float>
          <Particles />
        </Rig>
        <EffectComposer>
          <Bloom
            intensity={0.9}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
}
