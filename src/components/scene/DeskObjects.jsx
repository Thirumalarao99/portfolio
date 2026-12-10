/* eslint react/no-unknown-property: off, react/prop-types: off */
import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  createMonitorTexture,
  createStickyNoteTexture,
  createWhiteWoodTexture,
} from "./proceduralTextures";

const DESK_TOP_Y = 0.07;

function HoverTooltip({ visible, label }) {
  if (!visible) return null;
  return (
    <Html position={[0, 0.36, 0]} center distanceFactor={5} pointerEvents="none">
      <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#DCECF5] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#172B3A] shadow-lg backdrop-blur">
        {label}
      </div>
    </Html>
  );
}

function DraggableDeskProp({
  initialPosition,
  bounds = { minX: -2.35, maxX: 2.35, minZ: -0.75, maxZ: 0.95 },
  onDragStateChange,
  onClickProp,
  tooltip,
  disabled = false,
  children,
}) {
  const groupRef = useRef(null);
  const { gl } = useThree();
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -DESK_TOP_Y), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);
  const dragStartPointer = useRef({ x: 0, y: 0 });
  const offset = useRef(new THREE.Vector3());
  const movedDistance = useRef(0);

  useEffect(() => {
    if (!hovered && !dragging) return undefined;
    gl.domElement.style.cursor = dragging ? "grabbing" : "grab";
    return () => {
      gl.domElement.style.cursor = "auto";
    };
  }, [hovered, dragging, gl]);

  const handlePointerDown = (e) => {
    if (disabled) {
      onClickProp?.();
      return;
    }
    e.stopPropagation();
    e.target.setPointerCapture?.(e.pointerId);
    dragStartPointer.current = { x: e.clientX, y: e.clientY };
    movedDistance.current = 0;

    if (e.ray.intersectPlane(dragPlane, hitPoint) && groupRef.current) {
      offset.current.set(
        groupRef.current.position.x - hitPoint.x,
        0,
        groupRef.current.position.z - hitPoint.z,
      );
    }
    setDragging(true);
    onDragStateChange?.(true);
  };

  const handlePointerMove = (e) => {
    if (!dragging || !groupRef.current) return;
    e.stopPropagation();
    const dx = e.clientX - dragStartPointer.current.x;
    const dy = e.clientY - dragStartPointer.current.y;
    movedDistance.current = Math.hypot(dx, dy);

    if (e.ray.intersectPlane(dragPlane, hitPoint)) {
      const nextX = THREE.MathUtils.clamp(hitPoint.x + offset.current.x, bounds.minX, bounds.maxX);
      const nextZ = THREE.MathUtils.clamp(hitPoint.z + offset.current.z, bounds.minZ, bounds.maxZ);
      groupRef.current.position.x = nextX;
      groupRef.current.position.z = nextZ;
    }
  };

  const handlePointerUp = (e) => {
    if (!dragging) return;
    e.stopPropagation();
    e.target.releasePointerCapture?.(e.pointerId);
    setDragging(false);
    onDragStateChange?.(false);
    if (movedDistance.current < 6) {
      onClickProp?.();
    }
  };

  return (
    <group
      ref={groupRef}
      position={initialPosition}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {children}
      <HoverTooltip visible={hovered && !dragging} label={tooltip} />
    </group>
  );
}

function WhiteDeskLamp({ lampOn, onToggleLamp }) {
  const spotRef = useRef(null);
  const pointRef = useRef(null);
  const bulbMatRef = useRef(null);
  const targetObj = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(-0.35, 0.08, 0.25);
    return obj;
  }, []);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    const spotTarget = lampOn ? 9.5 : 0;
    const pointTarget = lampOn ? 1.4 : 0;
    const emissiveTarget = lampOn ? 1.6 : 0.05;
    if (spotRef.current) {
      spotRef.current.intensity = THREE.MathUtils.damp(spotRef.current.intensity, spotTarget, 6, delta);
    }
    if (pointRef.current) {
      pointRef.current.intensity = THREE.MathUtils.damp(pointRef.current.intensity, pointTarget, 6, delta);
    }
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        bulbMatRef.current.emissiveIntensity,
        emissiveTarget,
        7,
        delta,
      );
    }
  });

  return (
    <group
      position={[-2.05, DESK_TOP_Y, -0.45]}
      onClick={(e) => {
        e.stopPropagation();
        onToggleLamp();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <primitive object={targetObj} />
      {/* Matte white weighted base */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.23, 0.06, 28]} />
        <meshStandardMaterial color="#ffffff" roughness={0.32} metalness={0.1} />
      </mesh>
      {/* Cyan touch switch ring */}
      <mesh position={[0.1, 0.068, 0.06]}>
        <cylinderGeometry args={[0.026, 0.026, 0.02, 16]} />
        <meshStandardMaterial
          color={lampOn ? "#32BDE0" : "#94a3b8"}
          emissive={lampOn ? "#32BDE0" : "#000000"}
          emissiveIntensity={lampOn ? 0.65 : 0}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>
      {/* Lower brushed silver arm */}
      <mesh position={[-0.08, 0.45, -0.04]} rotation={[0.12, 0, 0.22]} castShadow>
        <cylinderGeometry args={[0.022, 0.026, 0.85, 14]} />
        <meshStandardMaterial color="#e2ecf4" metalness={0.65} roughness={0.25} />
      </mesh>
      {/* Silver joint */}
      <mesh position={[-0.18, 0.86, -0.09]} castShadow>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#cbd8e3" metalness={0.75} roughness={0.2} />
      </mesh>
      {/* Upper arm */}
      <mesh position={[0.1, 1.12, 0.08]} rotation={[0.35, 0, -0.78]} castShadow>
        <cylinderGeometry args={[0.019, 0.022, 0.72, 14]} />
        <meshStandardMaterial color="#e2ecf4" metalness={0.65} roughness={0.25} />
      </mesh>
      {/* White minimalist lamp shade */}
      <group position={[0.42, 1.24, 0.22]} rotation={[0.35, 0.2, -0.42]}>
        <mesh castShadow>
          <coneGeometry args={[0.24, 0.28, 28, 1, true]} />
          <meshStandardMaterial color="#ffffff" metalness={0.12} roughness={0.32} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.055, 0.065, 0.07, 16]} />
          <meshStandardMaterial color="#d8e6f0" metalness={0.6} roughness={0.25} />
        </mesh>
        {/* Soft daylight bulb */}
        <mesh position={[0, -0.04, 0]}>
          <sphereGeometry args={[0.062, 18, 18]} />
          <meshStandardMaterial
            ref={bulbMatRef}
            color="#ffffff"
            emissive="#eaf6ff"
            emissiveIntensity={1.5}
            roughness={0.15}
          />
        </mesh>
        <spotLight
          ref={spotRef}
          position={[0, -0.08, 0]}
          target={targetObj}
          angle={0.78}
          penumbra={0.8}
          intensity={9.5}
          distance={7.5}
          decay={1.4}
          color="#fffef9"
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <pointLight
          ref={pointRef}
          position={[0, -0.14, 0]}
          intensity={1.4}
          distance={3.5}
          color="#eaf6ff"
        />
      </group>
      <HoverTooltip
        visible={hovered}
        label={lampOn ? "White Desk Lamp: ON (Click to toggle)" : "White Desk Lamp: OFF (Click to turn ON)"}
      />
    </group>
  );
}

function FloatingTechBadges({ reducedMotion, visible }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
  });

  if (!visible) return null;

  const badges = [
    { label: "React.js", pos: [-1.42, 1.56, 0.1] },
    { label: "JavaScript", pos: [1.44, 1.5, 0.1] },
    { label: "Tailwind CSS", pos: [1.38, 0.72, 0.14] },
  ];

  return (
    <group ref={groupRef}>
      {badges.map((b) => (
        <Html key={b.label} position={b.pos} center distanceFactor={6} pointerEvents="none">
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#CDEEFF] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#147DA5] shadow-md backdrop-blur">
            {b.label}
          </div>
        </Html>
      ))}
    </group>
  );
}

function SilverComputerMonitor({
  monitorOn,
  onToggleMonitor,
  onOpenProjects,
  activeSection,
  activeProjectTitle,
  reducedMotion,
  showFloatingBadges,
}) {
  const screenGroupRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const screenTexture = useMemo(
    () =>
      createMonitorTexture({
        isOn: monitorOn,
        activeSection,
        projectTitle: activeProjectTitle,
      }),
    [monitorOn, activeSection, activeProjectTitle],
  );

  useEffect(() => () => screenTexture.dispose(), [screenTexture]);

  useFrame((_, delta) => {
    if (!screenGroupRef.current) return;
    const targetScaleY = monitorOn ? 1 : 0.03;
    if (reducedMotion) {
      screenGroupRef.current.scale.y = targetScaleY;
    } else {
      screenGroupRef.current.scale.y = THREE.MathUtils.damp(
        screenGroupRef.current.scale.y,
        targetScaleY,
        10,
        delta,
      );
    }
  });

  return (
    <group position={[0, DESK_TOP_Y, -0.62]}>
      {/* Apple-style aluminum stand base */}
      <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.028, 0.42]} />
        <meshStandardMaterial color="#e5edf4" metalness={0.78} roughness={0.22} />
      </mesh>
      {/* Stand neck */}
      <mesh position={[0, 0.42, -0.1]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.14, 0.82, 0.07]} />
        <meshStandardMaterial color="#dce6ef" metalness={0.8} roughness={0.22} />
      </mesh>

      {/* Display chassis */}
      <group position={[0, 0.94, 0.02]}>
        <mesh
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            onOpenProjects();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
        >
          <boxGeometry args={[2.38, 1.34, 0.068]} />
          <meshStandardMaterial color="#f5f9fc" metalness={0.45} roughness={0.24} />
        </mesh>

        {/* Crisp white/silver thin frame border */}
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[2.32, 1.28, 0.01]} />
          <meshStandardMaterial color="#ffffff" roughness={0.25} metalness={0.15} />
        </mesh>

        {/* Screen plane */}
        <group ref={screenGroupRef} position={[0, 0, 0.041]}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onOpenProjects();
            }}
          >
            <planeGeometry args={[2.24, 1.22]} />
            <meshStandardMaterial
              map={screenTexture}
              emissive="#ffffff"
              emissiveMap={screenTexture}
              emissiveIntensity={monitorOn ? 0.32 : 0.08}
              roughness={0.25}
              metalness={0.04}
            />
          </mesh>
        </group>

        {/* Interactive Power Button LED */}
        <group
          position={[0.98, -0.62, 0.042]}
          onClick={(e) => {
            e.stopPropagation();
            onToggleMonitor();
          }}
        >
          <mesh>
            <boxGeometry args={[0.14, 0.045, 0.02]} />
            <meshStandardMaterial color="#eaf6ff" metalness={0.3} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <sphereGeometry args={[0.014, 12, 12]} />
            <meshStandardMaterial
              color={monitorOn ? "#32BDE0" : "#94a3b8"}
              emissive={monitorOn ? "#32BDE0" : "#000000"}
              emissiveIntensity={monitorOn ? 0.9 : 0}
            />
          </mesh>
        </group>

        <FloatingTechBadges reducedMotion={reducedMotion} visible={showFloatingBadges} />

        <HoverTooltip
          visible={hovered}
          label={monitorOn ? "Studio Monitor: Click to view Projects" : "Monitor Sleeping — Click power button to wake"}
        />
      </group>
    </group>
  );
}

function CleanKeyboardAndMouse({ reducedMotion }) {
  const mouseRef = useRef(null);
  const [mouseHovered, setMouseHovered] = useState(false);

  const keyRows = useMemo(() => {
    const rows = [];
    for (let r = 0; r < 5; r += 1) {
      const cols = r === 4 ? 8 : 14;
      for (let c = 0; c < cols; c += 1) {
        const x =
          r === 4
            ? c === 3
              ? 0
              : -0.52 + c * 0.145
            : -0.58 + c * 0.089;
        const width = r === 4 && c === 3 ? 0.44 : 0.072;
        const isEsc = r === 0 && c === 0;
        const isEnter = r === 2 && c === 13;
        const isSpace = r === 4 && c === 3;
        const color = isEsc || isEnter ? "#32BDE0" : isSpace ? "#CDEEFF" : "#ffffff";
        rows.push({
          key: `${r}-${c}`,
          pos: [x, 0.036, -0.11 + r * 0.056],
          width,
          color,
        });
      }
    }
    return rows;
  }, []);

  useFrame((_, delta) => {
    if (!mouseRef.current || reducedMotion) return;
    const targetY = mouseHovered ? 0.042 : 0.022;
    const targetRotZ = mouseHovered ? -0.06 : 0;
    mouseRef.current.position.y = THREE.MathUtils.damp(mouseRef.current.position.y, targetY, 8, delta);
    mouseRef.current.rotation.z = THREE.MathUtils.damp(mouseRef.current.rotation.z, targetRotZ, 8, delta);
  });

  return (
    <group position={[-0.12, DESK_TOP_Y + 0.014, 0.25]}>
      {/* Silver aluminum keyboard frame */}
      <mesh castShadow receiveShadow rotation={[0.06, 0, 0]}>
        <boxGeometry args={[1.34, 0.04, 0.42]} />
        <meshStandardMaterial color="#e5edf4" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Crisp white & cyan keycaps */}
      <group rotation={[0.06, 0, 0]}>
        {keyRows.map((k) => (
          <mesh key={k.key} position={k.pos} castShadow>
            <boxGeometry args={[k.width, 0.024, 0.044]} />
            <meshStandardMaterial color={k.color} roughness={0.35} metalness={0.05} />
          </mesh>
        ))}
      </group>

      {/* Minimalist white wireless mouse with interactive hover lift */}
      <group
        ref={mouseRef}
        position={[0.98, 0.022, 0.04]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setMouseHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setMouseHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <mesh castShadow receiveShadow scale={[0.9, 0.56, 1.35]}>
          <sphereGeometry args={[0.095, 22, 18]} />
          <meshStandardMaterial color="#ffffff" roughness={0.22} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0.038, -0.04]}>
          <boxGeometry args={[0.016, 0.018, 0.04]} />
          <meshStandardMaterial color="#32BDE0" roughness={0.3} />
        </mesh>
        <HoverTooltip visible={mouseHovered} label="Wireless Mouse" />
      </group>
    </group>
  );
}

function InteractiveAboutBook({ onOpenAbout, reducedMotion }) {
  const coverRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!coverRef.current) return;
    const targetRot = hovered ? -0.34 : -0.08;
    if (reducedMotion) {
      coverRef.current.rotation.z = targetRot;
    } else {
      coverRef.current.rotation.z = THREE.MathUtils.damp(coverRef.current.rotation.z, targetRot, 8, delta);
      coverRef.current.position.y = 0.055 + (hovered ? 0.01 : Math.sin(state.clock.elapsedTime * 1.8) * 0.002);
    }
  });

  return (
    <group
      position={[-1.42, DESK_TOP_Y, 0.45]}
      rotation={[0, 0.26, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onOpenAbout();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* White & sky-blue hardcover book */}
      <mesh position={[0, 0.014, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.024, 0.72]} />
        <meshStandardMaterial color="#CDEEFF" roughness={0.45} metalness={0.05} />
      </mesh>
      {/* Crisp white pages */}
      <mesh position={[0.01, 0.036, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.035, 0.68]} />
        <meshStandardMaterial color="#ffffff" roughness={0.7} />
      </mesh>
      {/* Top animated cover */}
      <mesh ref={coverRef} position={[0, 0.058, 0]} castShadow>
        <boxGeometry args={[0.56, 0.018, 0.72]} />
        <meshStandardMaterial color="#EAF6FF" roughness={0.38} metalness={0.08} />
      </mesh>
      {/* Cyan spine accent */}
      <mesh position={[-0.275, 0.036, 0]}>
        <boxGeometry args={[0.02, 0.06, 0.72]} />
        <meshStandardMaterial color="#32BDE0" roughness={0.35} />
      </mesh>
      {/* Cyan bookmark ribbon */}
      <mesh position={[0.14, 0.025, 0.37]} rotation={[0.1, 0.08, 0]}>
        <boxGeometry args={[0.03, 0.006, 0.16]} />
        <meshStandardMaterial color="#147DA5" roughness={0.45} />
      </mesh>
      <HoverTooltip visible={hovered} label="About Me Book (Click to open)" />
    </group>
  );
}

function ModernBookshelf({ onSelectBookSection }) {
  const [hoveredId, setHoveredId] = useState(null);
  const books = useMemo(
    () => [
      { id: "frontend", title: "Frontend Development", color: "#32BDE0", height: 0.52, thickness: 0.11, x: -0.46 },
      { id: "languages", title: "Programming Languages", color: "#147DA5", height: 0.48, thickness: 0.1, x: -0.33 },
      { id: "uiux", title: "UI/UX Design", color: "#CDEEFF", height: 0.54, thickness: 0.11, x: -0.2 },
      { id: "tools", title: "Tools & Technologies", color: "#FFFFFF", height: 0.46, thickness: 0.1, x: -0.07 },
      { id: "about", title: "About Me Book", color: "#EAF6FF", height: 0.5, thickness: 0.1, x: 0.06 },
    ],
    [],
  );

  return (
    <group position={[1.55, 1.95, -1.24]}>
      {/* Modern white floating shelf */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.055, 0.42]} />
        <meshStandardMaterial color="#ffffff" roughness={0.38} metalness={0.08} />
      </mesh>
      {/* Brushed silver brackets */}
      {[-0.62, 0.62].map((bx) => (
        <mesh key={bx} position={[bx, -0.09, -0.14]} castShadow>
          <boxGeometry args={[0.04, 0.16, 0.14]} />
          <meshStandardMaterial color="#dce6ef" metalness={0.65} roughness={0.25} />
        </mesh>
      ))}
      {/* Neatly arranged white, sky-blue, and cyan books */}
      {books.map((book) => {
        const isHovered = hoveredId === book.id;
        return (
          <group
            key={book.id}
            position={[book.x, 0.03 + book.height / 2, isHovered ? 0.09 : 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectBookSection(book.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(book.id);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = "auto";
            }}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[book.thickness, book.height, 0.3]} />
              <meshStandardMaterial color={book.color} roughness={0.42} metalness={0.05} />
            </mesh>
            <mesh position={[0, book.height * 0.22, 0.153]}>
              <boxGeometry args={[book.thickness * 0.85, 0.035, 0.01]} />
              <meshStandardMaterial color="#172B3A" roughness={0.4} />
            </mesh>
            <HoverTooltip visible={isHovered} label={`Open: ${book.title}`} />
          </group>
        );
      })}
      {/* Small white shelf succulent */}
      <group position={[0.48, 0.03, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.07, 0.16, 18]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.2, 0]} castShadow>
          <dodecahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#22c55e" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function WhiteCoffeeMug({ reducedMotion }) {
  const mugRef = useRef(null);
  const steamRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (mugRef.current && !reducedMotion) {
      const targetY = hovered ? 0.025 : 0;
      mugRef.current.position.y = THREE.MathUtils.damp(mugRef.current.position.y, targetY, 8, delta);
    }
    if (steamRef.current && !reducedMotion) {
      const t = state.clock.elapsedTime;
      steamRef.current.position.y = 0.25 + ((t * 0.12) % 0.14);
      steamRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group
      ref={mugRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Sky blue coaster */}
      <mesh position={[0, 0.008, 0]} receiveShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.016, 24]} />
        <meshStandardMaterial color="#CDEEFF" roughness={0.5} />
      </mesh>
      {/* Matte white ceramic mug */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.105, 0.095, 0.2, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.28} metalness={0.08} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.11, 0.11, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.058, 0.016, 10, 20, Math.PI]} />
        <meshStandardMaterial color="#ffffff" roughness={0.28} metalness={0.08} />
      </mesh>
      {/* Coffee surface */}
      <mesh position={[0, 0.195, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.092, 20]} />
        <meshStandardMaterial color="#5c3a21" roughness={0.22} />
      </mesh>
      {!reducedMotion && (
        <group ref={steamRef} position={[0, 0.25, 0]}>
          <mesh position={[-0.02, 0, 0]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#cdeeff" transparent opacity={0.45} />
          </mesh>
          <mesh position={[0.025, 0.04, 0.01]}>
            <sphereGeometry args={[0.016, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function IndoorPlant({ reducedMotion }) {
  const leavesRef = useRef(null);

  useFrame((state) => {
    if (!leavesRef.current || reducedMotion) return;
    leavesRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.9) * 0.025;
  });

  const leaves = useMemo(
    () => [
      { pos: [0, 0.26, 0], rot: [0.2, 0, 0.1], scale: [1, 1.5, 0.4] },
      { pos: [-0.09, 0.24, 0.06], rot: [0.35, 0.7, 0.4], scale: [0.9, 1.35, 0.35] },
      { pos: [0.09, 0.25, 0.05], rot: [0.3, -0.7, -0.45], scale: [0.9, 1.4, 0.35] },
      { pos: [0.02, 0.24, -0.09], rot: [-0.4, 0.2, 0.15], scale: [0.85, 1.25, 0.35] },
      { pos: [-0.06, 0.22, -0.05], rot: [-0.3, -0.5, 0.35], scale: [0.8, 1.2, 0.35] },
    ],
    [],
  );

  return (
    <group position={[2.22, DESK_TOP_Y, -0.48]}>
      {/* White matte planter */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.12, 0.22, 24]} />
        <meshStandardMaterial color="#ffffff" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.145, 20]} />
        <meshStandardMaterial color="#4a3728" roughness={0.95} />
      </mesh>
      <group ref={leavesRef}>
        {leaves.map((leaf, idx) => (
          <mesh key={idx} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
            <sphereGeometry args={[0.095, 12, 12]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#22c55e" : "#16a34a"} roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const DeskObjects = ({
  lampOn,
  onToggleLamp,
  monitorOn,
  onToggleMonitor,
  activeSection,
  activeProjectTitle,
  onOpenAbout,
  onSelectBookSection,
  onOpenProjects,
  onOpenResume,
  onOpenContact,
  onDragStateChange,
  isMobile,
  reducedMotion,
}) => {
  const deskWoodTexture = useMemo(() => createWhiteWoodTexture(), []);
  const stickyBlueTex = useMemo(() => createStickyNoteTexture("React.js\nClean UI", "#CDEEFF"), []);
  const stickyWhiteTex = useMemo(() => createStickyNoteTexture("Frontend\nDeveloper", "#FFFFFF"), []);

  useEffect(
    () => () => {
      deskWoodTexture.dispose();
      stickyBlueTex.dispose();
      stickyWhiteTex.dispose();
    },
    [deskWoodTexture, stickyBlueTex, stickyWhiteTex],
  );

  return (
    <group>
      {/* Premium White Wooden Computer Desk */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 0.14, 2.5]} />
        <meshStandardMaterial map={deskWoodTexture} color="#ffffff" roughness={0.42} metalness={0.04} />
      </mesh>

      {/* Brushed silver desk legs */}
      {[
        [-2.5, -0.76, -1.0],
        [2.5, -0.76, -1.0],
        [-2.5, -0.76, 1.0],
        [2.5, -0.76, 1.0],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow receiveShadow>
          <boxGeometry args={[0.1, 1.38, 0.1]} />
          <meshStandardMaterial color="#dce6ef" metalness={0.72} roughness={0.25} />
        </mesh>
      ))}

      {/* Soft light-blue desk mat */}
      <mesh position={[-0.02, DESK_TOP_Y + 0.004, 0.25]} receiveShadow>
        <boxGeometry args={[2.75, 0.008, 1.15]} />
        <meshStandardMaterial color="#EAF6FF" roughness={0.85} />
      </mesh>

      {/* White Desk Lamp with ON/OFF */}
      <WhiteDeskLamp lampOn={lampOn} onToggleLamp={onToggleLamp} />

      {/* Silver & White Studio Monitor */}
      <SilverComputerMonitor
        monitorOn={monitorOn}
        onToggleMonitor={onToggleMonitor}
        onOpenProjects={onOpenProjects}
        activeSection={activeSection}
        activeProjectTitle={activeProjectTitle}
        reducedMotion={reducedMotion}
        showFloatingBadges={activeSection === "home" && !isMobile}
      />

      {/* Clean White Mechanical Keyboard & Minimal Wireless Mouse */}
      <CleanKeyboardAndMouse reducedMotion={reducedMotion} />

      {/* Modern White Bookshelf with Sky Blue & Cyan Books */}
      <ModernBookshelf onSelectBookSection={onSelectBookSection} />

      {/* Interactive White & Cyan About Me Book */}
      <InteractiveAboutBook onOpenAbout={onOpenAbout} reducedMotion={reducedMotion} />

      {/* White Coffee Mug on Sky Blue Coaster */}
      <DraggableDeskProp
        initialPosition={[1.55, DESK_TOP_Y, 0.35]}
        onDragStateChange={onDragStateChange}
        tooltip="Coffee Mug (Drag on desk)"
        disabled={isMobile}
      >
        <WhiteCoffeeMug reducedMotion={reducedMotion} />
      </DraggableDeskProp>

      {/* White & Cyan Resume Folder */}
      <DraggableDeskProp
        initialPosition={[1.95, DESK_TOP_Y, 0.62]}
        onDragStateChange={onDragStateChange}
        onClickProp={onOpenResume}
        tooltip="Resume PDF (Click to open · Drag to move)"
        disabled={isMobile}
      >
        <group rotation={[0, -0.18, 0]}>
          <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.024, 0.54]} />
            <meshStandardMaterial color="#EAF6FF" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.029, 0]}>
            <boxGeometry args={[0.36, 0.006, 0.46]} />
            <meshStandardMaterial color="#ffffff" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.034, -0.14]}>
            <boxGeometry args={[0.24, 0.005, 0.04]} />
            <meshStandardMaterial color="#32BDE0" roughness={0.35} />
          </mesh>
        </group>
      </DraggableDeskProp>

      {/* White & Cyan Contact Card */}
      <DraggableDeskProp
        initialPosition={[1.38, DESK_TOP_Y, 0.72]}
        onDragStateChange={onDragStateChange}
        onClickProp={onOpenContact}
        tooltip="Contact Card (Click to connect · Drag to move)"
        disabled={isMobile}
      >
        <group rotation={[0, 0.14, 0]}>
          <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.38, 0.018, 0.24]} />
            <meshStandardMaterial color="#ffffff" roughness={0.32} />
          </mesh>
          <mesh position={[-0.1, 0.023, -0.04]}>
            <boxGeometry args={[0.12, 0.004, 0.03]} />
            <meshStandardMaterial color="#32BDE0" roughness={0.3} />
          </mesh>
        </group>
      </DraggableDeskProp>

      {/* Small Green Indoor Plant */}
      <IndoorPlant reducedMotion={reducedMotion} />

      {/* Blue and White Sticky Notes */}
      <mesh position={[-0.78, DESK_TOP_Y + 0.38, -0.62]} rotation={[0.04, 0.1, -0.08]}>
        <planeGeometry args={[0.24, 0.24]} />
        <meshStandardMaterial map={stickyBlueTex} roughness={0.8} />
      </mesh>
      <mesh position={[0.78, DESK_TOP_Y + 0.34, -0.62]} rotation={[0.04, -0.1, 0.07]}>
        <planeGeometry args={[0.22, 0.22]} />
        <meshStandardMaterial map={stickyWhiteTex} roughness={0.8} />
      </mesh>

      {/* Minimalist white pen cup */}
      <group position={[1.82, DESK_TOP_Y, -0.35]}>
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.07, 0.065, 0.2, 18]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        <mesh position={[-0.015, 0.21, 0.01]} rotation={[0.14, 0, 0.16]} castShadow>
          <cylinderGeometry args={[0.009, 0.009, 0.22, 10]} />
          <meshStandardMaterial color="#32BDE0" roughness={0.35} />
        </mesh>
        <mesh position={[0.02, 0.2, -0.01]} rotation={[-0.12, 0, -0.18]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.2, 10]} />
          <meshStandardMaterial color="#147DA5" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
};

export default DeskObjects;
