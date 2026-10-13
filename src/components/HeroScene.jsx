/* eslint react/no-unknown-property: off, react/prop-types: off */
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function Sculpture({ reducedMotion }) {
  const rig = useRef(null);
  const core = useRef(null);
  const ringA = useRef(null);
  const ringB = useRef(null);

  useFrame((state, delta) => {
    if (!rig.current) return;
    const targetX = reducedMotion ? 0.12 : 0.12 + state.pointer.y * 0.16;
    const targetY = reducedMotion ? 0.28 : state.pointer.x * 0.23;
    if (!reducedMotion) rig.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
    rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, targetX, 3, delta);
    rig.current.rotation.y = THREE.MathUtils.damp(
      rig.current.rotation.y,
      targetY + (reducedMotion ? 0 : state.clock.elapsedTime * 0.1),
      3,
      delta,
    );
    if (core.current && !reducedMotion) {
      core.current.rotation.y += delta * 0.12;
      core.current.rotation.z += delta * 0.045;
    }
    if (ringA.current && !reducedMotion) ringA.current.rotation.z -= delta * 0.08;
    if (ringB.current && !reducedMotion) ringB.current.rotation.x += delta * 0.06;
  });

  return (
    <group ref={rig}>
      <mesh ref={core} castShadow>
        <icosahedronGeometry args={[1.12, 2]} />
        <meshPhysicalMaterial
          color="#8be5ee"
          metalness={0.75}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#087d9b"
          emissiveIntensity={0.28}
        />
      </mesh>
      <mesh ref={ringA} rotation={[0.8, 0.25, 0.2]}>
        <torusGeometry args={[1.52, 0.026, 12, 160]} />
        <meshStandardMaterial color="#e7ffff" metalness={0.8} roughness={0.24} />
      </mesh>
      <mesh ref={ringB} rotation={[1.4, 0.6, -0.35]}>
        <torusGeometry args={[1.72, 0.012, 10, 160]} />
        <meshStandardMaterial color="#59d8e4" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[1.45, 0.6, 0.15]} castShadow>
        <icosahedronGeometry args={[0.17, 1]} />
        <meshPhysicalMaterial color="#f3ffff" metalness={0.5} roughness={0.14} clearcoat={1} />
      </mesh>
      <mesh position={[-1.4, -0.7, 0.1]} castShadow>
        <icosahedronGeometry args={[0.12, 1]} />
        <meshPhysicalMaterial color="#b9f7fb" metalness={0.65} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.1, -1.58, -0.1]} castShadow>
        <icosahedronGeometry args={[0.1, 1]} />
        <meshPhysicalMaterial color="#f1ffff" metalness={0.5} roughness={0.18} clearcoat={1} />
      </mesh>
    </group>
  );
}

function AmbientParticles({ reducedMotion }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const result = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i += 1) {
      const angle = i * 2.39996;
      const radius = 1.8 + (i % 7) * 0.12;
      result[i * 3] = Math.cos(angle) * radius;
      result[i * 3 + 1] = Math.sin(angle * 1.4) * 1.65;
      result[i * 3 + 2] = Math.sin(angle) * 0.8;
    }
    return result;
  }, []);

  useFrame((state, delta) => {
    if (points.current && !reducedMotion) points.current.rotation.y += delta * 0.025;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#b7c5ff" size={0.035} transparent opacity={0.62} sizeAttenuation />
    </points>
  );
}

const HeroScene = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="hero-canvas" role="img" aria-label="A slowly rotating, cyan and pearl 3D geometric sculpture">
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback" aria-hidden="true" />}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.72} />
          <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffffff" />
          <pointLight position={[-4, -2, 3]} intensity={18} color="#15c4db" />
          <pointLight position={[3, -2, -1]} intensity={12} color="#8debf1" />
          <Sculpture reducedMotion={Boolean(reducedMotion)} />
          <AmbientParticles reducedMotion={Boolean(reducedMotion)} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
