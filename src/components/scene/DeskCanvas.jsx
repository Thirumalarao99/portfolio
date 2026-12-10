/* eslint react/no-unknown-property: off, react/prop-types: off */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { checkWebGLSupport } from "../../utils/webgl";
import BrightRoomEnvironment from "./BrightRoomEnvironment";
import DeskObjects from "./DeskObjects";

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onWebGLUnavailable?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const SECTION_CAMERA_PRESETS = {
  home: { pos: [0.35, 1.95, 4.45], target: [0.0, 0.82, -0.15] },
  about: { pos: [-1.75, 1.65, 3.05], target: [-1.1, 0.35, 0.25] },
  skills: { pos: [1.55, 2.25, 3.35], target: [1.3, 1.75, -0.95] },
  projects: { pos: [0.05, 1.28, 2.65], target: [0.0, 1.0, -0.58] },
  experience: { pos: [-0.85, 2.15, 4.25], target: [0.15, 0.9, -0.3] },
  contact: { pos: [1.45, 1.85, 3.05], target: [1.25, 0.25, 0.45] },
};

const MOBILE_HOME_PRESET = { pos: [0.0, 2.35, 6.95], target: [0.0, 0.65, -0.2] };

function CameraController({ activeSection, scrollProgress, isDraggingProp, viewportMode, reducedMotion }) {
  const { camera, size } = useThree();
  const basePos = useRef({ x: 0.35, y: 1.95, z: 4.45 });
  const baseTarget = useRef({ x: 0.0, y: 0.82, z: -0.15 });
  const lookAtVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const isPortraitMobile = viewportMode === "mobile" || aspect < 0.85;

    let nextPos;
    let nextTarget;

    if (isPortraitMobile && activeSection === "home") {
      // Frame the whole desk cleanly in portrait mobile view
      const portraitExtraZ = aspect < 0.6 ? 1.15 : 0.35;
      nextPos = [MOBILE_HOME_PRESET.pos[0], MOBILE_HOME_PRESET.pos[1], MOBILE_HOME_PRESET.pos[2] + portraitExtraZ];
      nextTarget = MOBILE_HOME_PRESET.target;
    } else {
      const preset = SECTION_CAMERA_PRESETS[activeSection] || SECTION_CAMERA_PRESETS.home;
      const zBoost = isPortraitMobile ? 2.45 : viewportMode === "tablet" ? 0.85 : 0;
      const yBoost = isPortraitMobile ? 0.45 : 0;
      nextPos = [
        isPortraitMobile ? preset.pos[0] * 0.55 : preset.pos[0],
        preset.pos[1] + yBoost,
        preset.pos[2] + zBoost,
      ];
      nextTarget = [
        isPortraitMobile ? preset.target[0] * 0.6 : preset.target[0],
        preset.target[1],
        preset.target[2],
      ];
    }

    if (reducedMotion) {
      basePos.current = { x: nextPos[0], y: nextPos[1], z: nextPos[2] };
      baseTarget.current = { x: nextTarget[0], y: nextTarget[1], z: nextTarget[2] };
      return;
    }

    gsap.to(basePos.current, {
      x: nextPos[0],
      y: nextPos[1],
      z: nextPos[2],
      duration: 1.1,
      ease: "power3.out",
      overwrite: "auto",
    });
    gsap.to(baseTarget.current, {
      x: nextTarget[0],
      y: nextTarget[1],
      z: nextTarget[2],
      duration: 1.1,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [activeSection, viewportMode, reducedMotion, size.width, size.height]);

  useFrame((state, delta) => {
    const pointerOffset =
      reducedMotion || isDraggingProp || viewportMode !== "desktop"
        ? { x: 0, y: 0 }
        : { x: state.pointer.x * 0.16, y: state.pointer.y * 0.08 };

    const scrollYawOffset =
      reducedMotion || viewportMode === "mobile" ? 0 : (scrollProgress - 0.5) * 0.22;

    const desiredX = basePos.current.x + pointerOffset.x + scrollYawOffset;
    const desiredY = basePos.current.y + pointerOffset.y;
    const desiredZ = basePos.current.z;

    if (reducedMotion) {
      camera.position.set(desiredX, desiredY, desiredZ);
    } else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredX, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredY, 4.5, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredZ, 4.5, delta);
    }

    lookAtVec.set(baseTarget.current.x, baseTarget.current.y, baseTarget.current.z);
    camera.lookAt(lookAtVec);
  });

  return null;
}

const Fallback2DBackdrop = () => (
  <div
    className="h-full w-full bg-[radial-gradient(ellipse_at_75%_25%,rgba(205,238,255,0.65),transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(234,246,255,0.8),transparent_48%),#FFFFFF]"
    aria-hidden="true"
  />
);

const DeskCanvas = ({
  activeSection,
  scrollProgress,
  lampOn,
  onToggleLamp,
  monitorOn,
  onToggleMonitor,
  activeProjectTitle,
  onOpenAbout,
  onSelectBookSection,
  onOpenProjects,
  onOpenResume,
  onOpenContact,
  viewportMode,
  reducedMotion,
  onWebGLUnavailable,
}) => {
  const [webglSupported] = useState(() => checkWebGLSupport());
  const [isDraggingProp, setIsDraggingProp] = useState(false);

  useEffect(() => {
    if (!webglSupported) {
      onWebGLUnavailable?.();
    }
  }, [webglSupported, onWebGLUnavailable]);

  if (!webglSupported) {
    return <Fallback2DBackdrop />;
  }

  return (
    <SceneErrorBoundary fallback={<Fallback2DBackdrop />} onWebGLUnavailable={onWebGLUnavailable}>
      <Canvas
        shadows
        style={{ touchAction: viewportMode === "mobile" ? "pan-y" : "auto" }}
        dpr={viewportMode === "mobile" ? [1, 1.25] : [1, 1.75]}
        camera={{
          position: viewportMode === "mobile" ? [0, 2.35, 7.2] : [0.35, 1.95, 4.45],
          fov: viewportMode === "mobile" ? 50 : 40,
          near: 0.1,
          far: 45,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onWebGLUnavailable?.();
          });
        }}
        fallback={<Fallback2DBackdrop />}
      >
        <color attach="background" args={["#F4FAFF"]} />
        <fog attach="fog" args={["#F4FAFF", 10.5, 22]} />
        <Suspense fallback={null}>
          <CameraController
            activeSection={activeSection}
            scrollProgress={scrollProgress}
            isDraggingProp={isDraggingProp}
            viewportMode={viewportMode}
            reducedMotion={reducedMotion}
          />
          <BrightRoomEnvironment lampOn={lampOn} monitorOn={monitorOn} />
          <DeskObjects
            lampOn={lampOn}
            onToggleLamp={onToggleLamp}
            monitorOn={monitorOn}
            onToggleMonitor={onToggleMonitor}
            activeSection={activeSection}
            activeProjectTitle={activeProjectTitle}
            onOpenAbout={onOpenAbout}
            onSelectBookSection={onSelectBookSection}
            onOpenProjects={onOpenProjects}
            onOpenResume={onOpenResume}
            onOpenContact={onOpenContact}
            onDragStateChange={setIsDraggingProp}
            isMobile={viewportMode === "mobile"}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
};

export default DeskCanvas;
