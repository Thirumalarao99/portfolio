/* eslint react/no-unknown-property: off, react/prop-types: off */
import { useMemo } from "react";

const BrightRoomEnvironment = ({ lampOn, monitorOn }) => {
  const architecturalPanels = useMemo(
    () => [-2.7, -1.35, 0, 1.35, 2.7],
    [],
  );

  return (
    <group>
      {/* Natural bright daylight hemisphere */}
      <hemisphereLight
        args={["#ffffff", "#eaf6ff", lampOn ? 1.15 : 0.92]}
      />

      {/* Soft natural sunlight streaming from left window */}
      <directionalLight
        position={[-4.5, 5.5, 4.2]}
        intensity={lampOn ? 1.65 : 1.35}
        color="#fffdf8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0004}
      />

      {/* Crisp sky-blue bounce fill from right side */}
      <directionalLight
        position={[4.2, 3.0, 2.8]}
        intensity={0.55}
        color="#cdeeff"
      />

      {/* Subtle monitor daylight reflection */}
      <pointLight
        position={[0, 1.05, 0.35]}
        intensity={monitorOn ? 0.55 : 0.1}
        distance={3.2}
        color="#eaf6ff"
      />

      {/* Bright white architectural back wall */}
      <mesh position={[0, 1.7, -1.55]} receiveShadow>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#f6fbff" roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Minimalist white wall paneling behind the desk */}
      <group position={[0, 1.5, -1.49]}>
        {architecturalPanels.map((xPos) => (
          <mesh key={xPos} position={[xPos, 0, 0]} receiveShadow>
            <boxGeometry args={[1.28, 4.5, 0.03]} />
            <meshStandardMaterial color="#ffffff" roughness={0.85} metalness={0.02} />
          </mesh>
        ))}
      </group>

      {/* Daylight Window on the left wall */}
      <group position={[-4.35, 1.85, -0.35]} rotation={[0, Math.PI / 2, 0]}>
        {/* Outer white window frame */}
        <mesh>
          <boxGeometry args={[2.6, 2.5, 0.08]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
        {/* Bright daylight glass */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[2.32, 2.22]} />
          <meshStandardMaterial
            color="#eaf6ff"
            emissive="#cdeeff"
            emissiveIntensity={0.85}
            roughness={0.15}
          />
        </mesh>
        {/* Window mullions */}
        <mesh position={[0, 0, 0.055]}>
          <boxGeometry args={[0.05, 2.24, 0.03]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.1, 0.055]}>
          <boxGeometry args={[2.34, 0.05, 0.03]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </group>

      {/* Left architectural wall */}
      <mesh position={[-4.5, 1.7, 1.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 9]} />
        <meshStandardMaterial color="#f2f9ff" roughness={0.92} />
      </mesh>

      {/* Bright light-sky studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.45, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial color="#eef6fc" roughness={0.9} metalness={0.02} />
      </mesh>
    </group>
  );
};

export default BrightRoomEnvironment;
