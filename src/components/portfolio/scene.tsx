"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function HeroOrb() {
  const shaderRef = useRef<THREE.ShaderMaterial | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const lightRef = useRef<THREE.PointLight | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uGlow: { value: new THREE.Color("#4fa8ff") },
      uAccent: { value: new THREE.Color("#8468ff") },
    }),
    [],
  );

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = time;
    }

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.4, 0.06);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.8, 0.06);
    }

    if (lightRef.current) {
      lightRef.current.position.lerp(new THREE.Vector3(pointer.x * 3.4, pointer.y * 2.8, 2.6), 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      <pointLight ref={lightRef} color="#9ae8ff" intensity={16} position={[0, 0, 2.6]} />
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.2, 64]} />
          <shaderMaterial
            ref={shaderRef}
            transparent
            uniforms={uniforms}
            vertexShader={`
              uniform float uTime;
              varying vec3 vNormal;
              varying vec3 vPosition;

              void main() {
                vNormal = normal;
                vPosition = position;
                vec3 pos = position;
                float wave = sin(pos.y * 3.0 + uTime * 1.2) * 0.08;
                wave += cos(pos.x * 4.0 + uTime * 1.4) * 0.06;
                wave += sin(pos.z * 5.0 + uTime) * 0.05;
                pos += normal * wave;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
              }
            `}
            fragmentShader={`
              uniform float uTime;
              uniform vec3 uGlow;
              uniform vec3 uAccent;
              varying vec3 vNormal;
              varying vec3 vPosition;

              void main() {
                float fresnel = pow(1.0 - dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 2.5);
                float pulse = 0.5 + 0.5 * sin(uTime * 1.6 + vPosition.y * 3.0);
                vec3 color = mix(uGlow, uAccent, pulse);
                color += fresnel * 0.6;
                gl_FragColor = vec4(color, 0.92);
              }
            `}
          />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.75, 0.02, 16, 140]} />
        <meshBasicMaterial color="#bcd2ff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function HeroSceneInner() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <ambientLight intensity={0.9} />
      <HeroOrb />
      <Sparkles count={90} scale={[8, 5, 5]} size={2.2} speed={0.35} opacity={0.8} color="#91dcff" />
      <Environment preset="night" />
    </>
  );
}

function OrbitNodes() {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = clock.getElapsedTime() * 0.25 + pointer.x * 0.3;
    groupRef.current.rotation.x = pointer.y * 0.25;
  });

  const nodes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        const radius = index % 2 === 0 ? 1.75 : 1.25;
        return {
          position: [Math.cos(angle) * radius, Math.sin(angle) * radius, (index % 3) * 0.2 - 0.2] as [
            number,
            number,
            number,
          ],
          color: index % 2 === 0 ? "#6ee7ff" : "#9a7bff",
          scale: index % 2 === 0 ? 0.18 : 0.12,
        };
      }),
    [],
  );

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.72, 48, 48]} />
        <meshStandardMaterial color="#0e1630" emissive="#183673" emissiveIntensity={1.6} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.45, 0.02, 16, 120]} />
        <meshBasicMaterial color="#76d9ff" transparent opacity={0.4} />
      </mesh>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position} scale={node.scale}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
      <HeroSceneInner />
    </Canvas>
  );
}

export function OrbitScene() {
  return (
    <Canvas dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <PerspectiveCamera makeDefault position={[0, 0, 4.2]} />
      <ambientLight intensity={0.95} />
      <pointLight position={[2, 2, 2]} color="#8ad8ff" intensity={18} />
      <Float speed={1.2} rotationIntensity={0.15}>
        <OrbitNodes />
      </Float>
      <Sparkles count={60} scale={[5, 5, 4]} size={2.4} speed={0.22} opacity={0.6} color="#8dd8ff" />
    </Canvas>
  );
}
