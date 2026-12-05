import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { getFinish, type FinishId } from "@/lib/catalog";
import { useStudio } from "@/lib/studio-store";

const STUDIO_FALLBACK = "#241f1c";

const armCurve = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 0.18, -0.02),
    new THREE.Vector3(0.06, 0.46, 0.02),
    new THREE.Vector3(0.2, 0.78, 0.12),
    new THREE.Vector3(0.1, 1.05, 0.3),
    new THREE.Vector3(-0.02, 1.12, 0.48),
  ],
  false,
  "catmullrom",
  0.2,
);
const armGeom = new THREE.TubeGeometry(armCurve, 80, 0.042, 24, false);
const mount = armCurve.getPoint(1);
const neck = armCurve.getPoint(0);
const shadeEuler = new THREE.Euler(-0.42, 0.22, 0);
const lipWorld = new THREE.Vector3(0, -0.58, 0).applyEuler(shadeEuler).add(mount);

const baseGeo = new THREE.LatheGeometry(
  [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.72, 0.012),
    new THREE.Vector2(0.96, 0.04),
    new THREE.Vector2(0.98, 0.078),
    new THREE.Vector2(0.86, 0.11),
    new THREE.Vector2(0.42, 0.132),
    new THREE.Vector2(0.14, 0.155),
  ],
  80,
);

const shadeGeo = new THREE.CylinderGeometry(0.2, 0.52, 0.56, 72, 1, true);

const cordGeom = new THREE.TubeGeometry(
  new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.05, 0.03, -0.62),
    new THREE.Vector3(0.12, 0.016, -0.95),
    new THREE.Vector3(-0.08, 0.012, -1.28),
  ]),
  32,
  0.014,
  8,
  false,
);

function studioColor() {
  if (typeof document === "undefined") return STUDIO_FALLBACK;
  const value = getComputedStyle(document.documentElement).getPropertyValue("--color-studio").trim();
  return value || STUDIO_FALLBACK;
}

function paintTexture(
  size: number,
  paint: (ctx: CanvasRenderingContext2D, size: number) => void,
  colorSpace: THREE.ColorSpace,
) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  paint(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = colorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeMaps(id: FinishId) {
  const speck = id === "obsidian" ? 0.22 : 0.12;
  const base = paintTexture(
    256,
    (ctx, size) => {
      ctx.fillStyle = "#f4f1ea";
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 2200; i += 1) {
        const tone = 150 + Math.random() * 80;
        ctx.fillStyle = `rgba(${tone}, ${tone - 10}, ${tone - 22}, ${Math.random() * speck})`;
        ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1);
      }
      ctx.strokeStyle = "rgba(90, 70, 50, 0.08)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i += 1) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * size, 0);
        ctx.bezierCurveTo(
          Math.random() * size,
          size * 0.35,
          Math.random() * size,
          size * 0.65,
          Math.random() * size,
          size,
        );
        ctx.stroke();
      }
    },
    THREE.SRGBColorSpace,
  );
  base.repeat.set(1.4, 1);

  const shade = paintTexture(
    256,
    (ctx, size) => {
      ctx.fillStyle = "#f3f1ec";
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 1400; i += 1) {
        ctx.fillStyle = `rgba(50, 42, 34, ${Math.random() * 0.06})`;
        ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
      }
    },
    THREE.SRGBColorSpace,
  );
  shade.repeat.set(2, 1);

  const rough = paintTexture(
    256,
    (ctx, size) => {
      ctx.fillStyle = "#bdbdbd";
      ctx.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 2) {
        const tone = 120 + Math.floor(Math.random() * 110);
        ctx.fillStyle = `rgb(${tone}, ${tone}, ${tone})`;
        ctx.fillRect(x, 0, 1, size);
      }
    },
    THREE.NoColorSpace,
  );
  rough.repeat.set(8, 1);
  return { base, shade, rough };
}

function makeFloor(color: string) {
  return paintTexture(
    1024,
    (ctx, size) => {
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, size, size);
      const glow = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size * 0.28);
      glow.addColorStop(0, "#6e655c");
      glow.addColorStop(0.42, "#4d463f");
      glow.addColorStop(0.75, "#342e2a");
      glow.addColorStop(1, color);
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);
    },
    THREE.SRGBColorSpace,
  );
}

function mixWarmth(amount: number) {
  const color = new THREE.Color("#d5e3f8").lerp(
    new THREE.Color("#ffc49a"),
    THREE.MathUtils.clamp(amount, 0, 1),
  );
  return `#${color.getHexString()}`;
}

function RoomEnv() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 1.05;
    room.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      target.texture.dispose();
      target.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Lights() {
  const key = useStudio((state) => state.key);
  const fill = useStudio((state) => state.fill);
  const rim = useStudio((state) => state.rim);
  const warmth = useStudio((state) => state.warmth);
  const keyColor = mixWarmth(warmth);
  const fillColor = mixWarmth(warmth * 0.75);
  return (
    <>
      <hemisphereLight color="#fff6ec" groundColor="#3a332c" intensity={0.62} />
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[2.4, 5.4, 3.1]}
        intensity={key}
        color={keyColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.00012}
        shadow-normalBias={0.02}
        shadow-camera-near={0.4}
        shadow-camera-far={16}
        shadow-camera-left={-2.4}
        shadow-camera-right={2.4}
        shadow-camera-top={2.4}
        shadow-camera-bottom={-2.4}
      />
      <directionalLight position={[-2.6, 2.4, 2.2]} intensity={fill} color={fillColor} />
      <directionalLight position={[-2.4, 3.4, -2.2]} intensity={rim} color="#d7e6ff" />
    </>
  );
}

function Floor() {
  const map = useMemo(() => makeFloor(studioColor()), []);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <circleGeometry args={[9, 72]} />
      <meshStandardMaterial map={map} roughness={0.96} metalness={0} />
    </mesh>
  );
}

function Lamp() {
  const finishId = useStudio((state) => state.finishId);
  const lampOn = useStudio((state) => state.lampOn);
  const finish = getFinish(finishId);
  const maps = useMemo(() => makeMaps(finishId), [finishId]);
  const bulbMat = useRef<THREE.MeshStandardMaterial>(null);
  const lipMat = useRef<THREE.MeshStandardMaterial>(null);
  const poolMat = useRef<THREE.MeshBasicMaterial>(null);
  const lampLight = useRef<THREE.PointLight>(null);
  const metalMat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: finish.metal.color,
      metalness: finish.metal.metalness,
      roughness: finish.metal.roughness,
      roughnessMap: maps.rough,
      envMapIntensity: 1.05,
      clearcoat: 0.22,
      clearcoatRoughness: 0.35,
    });
  }, [finish, maps]);

  useEffect(() => {
    return () => {
      maps.base.dispose();
      maps.shade.dispose();
      maps.rough.dispose();
    };
  }, [maps]);

  useEffect(() => {
    return () => {
      metalMat.dispose();
    };
  }, [metalMat]);

  useFrame(({ clock }) => {
    const on = useStudio.getState().lampOn;
    const pulse = on ? 0.9 + Math.sin(clock.elapsedTime * 1.7) * 0.05 : 0;
    if (bulbMat.current) bulbMat.current.emissiveIntensity = pulse * 2.4;
    if (lipMat.current) lipMat.current.emissiveIntensity = on ? 1.5 + Math.sin(clock.elapsedTime * 1.7) * 0.1 : 0;
    if (lampLight.current) lampLight.current.intensity = pulse * 7;
    if (poolMat.current) poolMat.current.opacity = on ? 0.32 : 0;
  });

  const setCursor = (event: { nativeEvent: Event }, cursor: string) => {
    const target = event.nativeEvent.target;
    if (target instanceof HTMLElement) target.style.cursor = cursor;
  };

  return (
    <>
      <group position={[0, 0.01, 0]}>
        <mesh geometry={baseGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={maps.base}
            color={finish.base.color}
            roughness={finish.base.roughness}
            metalness={finish.base.metalness}
            envMapIntensity={0.35}
          />
        </mesh>
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={metalMat}>
          <torusGeometry args={[0.62, 0.008, 12, 80]} />
        </mesh>
        <mesh
          position={[0.16, 0.138, 0.5]}
          rotation={[-0.15, 0, 0]}
          onPointerDown={(event) => {
            event.stopPropagation();
            event.nativeEvent.stopImmediatePropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
            useStudio.getState().toggleLamp();
          }}
          onPointerOver={(event) => {
            event.stopPropagation();
            setCursor(event, "pointer");
          }}
          onPointerOut={(event) => setCursor(event, "")}
        >
          <cylinderGeometry args={[0.042, 0.042, 0.018, 28]} />
          <meshStandardMaterial
            color={lampOn ? "#2a2118" : "#1a1714"}
            emissive={finish.glow}
            emissiveIntensity={lampOn ? 0.45 : 0}
            roughness={0.45}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[neck.x, neck.y, neck.z]} material={metalMat} castShadow>
          <sphereGeometry args={[0.055, 28, 18]} />
        </mesh>
        <mesh geometry={armGeom} material={metalMat} castShadow />
        <mesh position={[mount.x, mount.y, mount.z]} material={metalMat} castShadow>
          <sphereGeometry args={[0.05, 28, 18]} />
        </mesh>
        <mesh geometry={cordGeom} castShadow>
          <meshStandardMaterial color="#2c2824" roughness={0.86} metalness={0} />
        </mesh>

        <group position={[mount.x, mount.y, mount.z]} rotation={shadeEuler}>
          <mesh geometry={shadeGeo} position={[0, -0.28, 0]} castShadow>
            <meshPhysicalMaterial
              map={finish.shade.transmission > 0.2 ? undefined : maps.shade}
              color={finish.shade.color}
              roughness={finish.shade.roughness}
              metalness={finish.shade.metalness}
              transmission={finish.shade.transmission}
              thickness={finish.shade.thickness}
              ior={1.5}
              clearcoat={finish.shade.clearcoat}
              clearcoatRoughness={0.2}
              envMapIntensity={1}
              attenuationColor={finish.glow}
              attenuationDistance={finish.shade.transmission > 0 ? 0.6 : 100}
              transparent={finish.shade.transmission > 0}
              emissive={finish.glow}
              emissiveIntensity={lampOn && finish.shade.transmission < 0.2 ? 0.05 : 0}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={metalMat}>
            <circleGeometry args={[0.2, 32]} />
          </mesh>
          <mesh position={[0, 0.045, 0]} material={metalMat} castShadow>
            <sphereGeometry args={[0.045, 24, 16]} />
          </mesh>
          <mesh position={[0, -0.22, 0]}>
            <sphereGeometry args={[0.075, 28, 18]} />
            <meshStandardMaterial
              ref={bulbMat}
              color={finish.glow}
              emissive={finish.glow}
              emissiveIntensity={lampOn ? 2.2 : 0}
            />
          </mesh>
          <pointLight
            ref={lampLight}
            position={[0, -0.2, 0]}
            color={finish.glow}
            intensity={lampOn ? 7 : 0}
            distance={1.5}
            decay={2}
          />
          <mesh position={[0, -0.56, 0]} rotation={[Math.PI / 2, 0, 0]} material={metalMat}>
            <torusGeometry args={[0.52, 0.016, 14, 72]} />
          </mesh>
          <mesh position={[0, -0.545, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.46, 0.012, 10, 64]} />
            <meshStandardMaterial
              ref={lipMat}
              color={finish.glow}
              emissive={finish.glow}
              emissiveIntensity={lampOn ? 1.6 : 0}
            />
          </mesh>
        </group>
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[lipWorld.x, 0.012, lipWorld.z]}>
        <circleGeometry args={[0.72, 48]} />
        <meshBasicMaterial
          ref={poolMat}
          color={finish.glow}
          transparent
          opacity={lampOn ? 0.34 : 0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}

function CameraRig() {
  const ref = useRef<OrbitControlsImpl>(null);
  const autoRotate = useStudio((state) => state.autoRotate);
  const resetToken = useStudio((state) => state.resetToken);
  const zoomToken = useStudio((state) => state.zoomToken);

  useLayoutEffect(() => {
    let frames = 0;
    let id = 0;
    const tick = () => {
      const controls = ref.current;
      if (controls) {
        controls.saveState();
        return;
      }
      if (frames < 30) {
        frames += 1;
        id = requestAnimationFrame(tick);
      }
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (resetToken === 0) return;
    ref.current?.reset();
  }, [resetToken]);

  useEffect(() => {
    if (zoomToken === 0) return;
    const controls = ref.current;
    if (!controls) return;
    const dir = useStudio.getState().zoomDir;
    const camera = controls.object;
    const offset = camera.position.clone().sub(controls.target);
    const next = THREE.MathUtils.clamp(
      offset.length() * (dir > 0 ? 0.78 : 1.28),
      controls.minDistance,
      controls.maxDistance,
    );
    offset.setLength(next);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }, [zoomToken]);

  return (
    <OrbitControls
      ref={ref}
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.72}
      zoomSpeed={0.68}
      autoRotate={autoRotate}
      autoRotateSpeed={0.6}
      minDistance={1.4}
      maxDistance={4.4}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 2 - 0.04}
      target={[0, 0.58, 0.12]}
    />
  );
}

export function ProductStage() {
  const background = useMemo(() => studioColor(), []);
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows
        dpr={[1, 1.6]}
        camera={{ position: [1.42, 0.92, 1.88], fov: 32, near: 0.08, far: 40 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.18;
        }}
      >
        <color attach="background" args={[background]} />
        <RoomEnv />
        <Lights />
        <Lamp />
        <Floor />
        <ContactShadows
          position={[0, 0.006, 0]}
          opacity={0.38}
          scale={8}
          blur={2.4}
          far={1.8}
          resolution={512}
          color="#120e0b"
          frames={1}
        />
        <CameraRig />
      </Canvas>
    </div>
  );
}
