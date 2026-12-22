"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import styles from "./KidsHeroLogo3D.module.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const MAX_TILT_DEG = 28;

function createCircleExtrusion(radius, depth, bevelThickness, bevelSize, curveSegments = 64) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    curveSegments,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 10,
    steps: 1,
  });
  geometry.center();
  return geometry;
}

function createLetterC() {
  const shape = new THREE.Shape();
  const rx = 0.29;
  const ry = 0.36;
  const ix = 0.16;
  const iy = 0.23;
  const start = 0.56;
  const end = Math.PI * 2 - 0.56;
  const steps = 36;

  for (let i = 0; i <= steps; i += 1) {
    const a = start + ((end - start) * i) / steps;
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i -= 1) {
    const a = start + ((end - start) * i) / steps;
    shape.lineTo(Math.cos(a) * ix, Math.sin(a) * iy);
  }
  shape.closePath();
  return shape;
}

function createLetterO() {
  const shape = new THREE.Shape();
  const rx = 0.3;
  const ry = 0.36;
  const ix = 0.17;
  const iy = 0.23;
  const steps = 40;

  for (let i = 0; i <= steps; i += 1) {
    const a = (Math.PI * 2 * i) / steps;
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i <= steps; i += 1) {
    const a = (Math.PI * 2 * i) / steps;
    const x = Math.cos(-a) * ix;
    const y = Math.sin(-a) * iy;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);
  return shape;
}

function createLetterD() {
  const shape = new THREE.Shape();
  const left = -0.25;
  const midX = -0.02;
  const outerRx = 0.31;
  const outerRy = 0.36;
  const innerTop = 0.23;
  const innerLeft = -0.12;
  const innerRx = 0.18;
  const innerRy = 0.23;
  const steps = 28;

  shape.moveTo(left, -outerRy);
  shape.lineTo(left, outerRy);
  shape.lineTo(midX, outerRy);
  for (let i = 0; i <= steps; i += 1) {
    const a = Math.PI / 2 - (Math.PI * i) / steps;
    shape.lineTo(midX + Math.cos(a) * outerRx, Math.sin(a) * outerRy);
  }
  shape.lineTo(left, -outerRy);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(innerLeft, -innerTop);
  hole.lineTo(midX, -innerTop);
  for (let i = 0; i <= steps; i += 1) {
    const a = -Math.PI / 2 + (Math.PI * i) / steps;
    hole.lineTo(midX + Math.cos(a) * innerRx, Math.sin(a) * innerRy);
  }
  hole.lineTo(innerLeft, innerTop);
  hole.closePath();
  shape.holes.push(hole);
  return shape;
}

function createLetterY() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.31, 0.36);
  shape.lineTo(-0.16, 0.36);
  shape.lineTo(0, 0.06);
  shape.lineTo(0.16, 0.36);
  shape.lineTo(0.31, 0.36);
  shape.lineTo(0.07, -0.07);
  shape.lineTo(0.07, -0.36);
  shape.lineTo(-0.07, -0.36);
  shape.lineTo(-0.07, -0.07);
  shape.closePath();
  return shape;
}

function createWordmarkMesh(material) {
  const group = new THREE.Group();
  const extrudeOptions = {
    depth: 0.09,
    curveSegments: 24,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.016,
    bevelSegments: 3,
    steps: 1,
  };

  const letters = [
    { shape: createLetterC(), x: -1.32 },
    { shape: createLetterO(), x: -0.66 },
    { shape: createLetterD(), x: 0.02 },
    { shape: createLetterD(), x: 0.69 },
    { shape: createLetterY(), x: 1.33 },
  ];

  letters.forEach(({ shape, x }) => {
    const geometry = new THREE.ExtrudeGeometry(shape, extrudeOptions);
    geometry.translate(0, 0, -extrudeOptions.depth / 2);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 0, 0);
    group.add(mesh);
  });

  return group;
}

function normalizeDeltaDeg(delta) {
  let d = delta;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

function getScreenAdjustedTilt(beta, gamma) {
  const angle = window.screen?.orientation?.angle ?? 0;
  if (angle === 90) return { x: -beta, y: gamma };
  if (angle === -90 || angle === 270) return { x: beta, y: -gamma };
  if (angle === 180) return { x: -gamma, y: -beta };
  return { x: gamma, y: beta };
}

function createCoddyScene(host) {
  const scene = new THREE.Scene();
  scene.background = null;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
    premultipliedAlpha: true,
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setClearAlpha(0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.className = styles.canvas;
  host.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04).texture;
  scene.environment = environment;
  pmrem.dispose();
  room.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) object.material.forEach((m) => m.dispose());
    else object.material?.dispose();
  });

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(0, 0, 12.6);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xf6fbff, 0x0b223d, 1.55));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
  keyLight.position.set(-4.5, 6, 8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xbbeeff, 2.4);
  rimLight.position.set(5, 2.5, -4);
  scene.add(rimLight);

  const blueAccentLight = new THREE.PointLight(0x20b7e6, 28, 14, 2);
  blueAccentLight.position.set(-2.6, -1.8, 4.5);
  scene.add(blueAccentLight);

  const interactiveLight = new THREE.PointLight(0x88e1ff, 18, 11, 2);
  interactiveLight.position.set(0, 0, 5.2);
  scene.add(interactiveLight);

  const composition = new THREE.Group();
  scene.add(composition);

  const root = new THREE.Group();
  composition.add(root);

  const coddyBlueMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x114f8f,
    metalness: 0.14,
    roughness: 0.24,
    clearcoat: 0.82,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.68,
  });

  const whiteLetterMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    emissive: 0x0c2440,
    emissiveIntensity: 0.1,
    metalness: 0.05,
    roughness: 0.2,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.75,
  });

  const glassRingMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xb6e7f7,
    metalness: 0.1,
    roughness: 0.12,
    transmission: 0.7,
    thickness: 0.45,
    ior: 1.38,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.4,
  });

  const cyanBeadMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x0897b9,
    metalness: 0.3,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.3,
  });

  const silverBeadMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe6eff7,
    metalness: 0.75,
    roughness: 0.16,
    clearcoat: 0.9,
    envMapIntensity: 1.5,
  });

  // Main CODDY emblem group preserving the exact circle + 2-bubble proportions.
  const coddyLogo = new THREE.Group();
  coddyLogo.position.set(0.24, 0.32, 0.4);
  root.add(coddyLogo);

  const mainRadius = 1.98;
  const mainDisc = new THREE.Mesh(
    createCircleExtrusion(mainRadius, 0.4, 0.17, 0.13, 72),
    coddyBlueMaterial,
  );
  coddyLogo.add(mainDisc);

  const mediumBubble = new THREE.Mesh(
    createCircleExtrusion(0.4, 0.32, 0.13, 0.1, 44),
    coddyBlueMaterial,
  );
  mediumBubble.position.set(-1.08, -1.8, 0.02);
  coddyLogo.add(mediumBubble);

  const smallBubble = new THREE.Mesh(
    createCircleExtrusion(0.22, 0.24, 0.1, 0.075, 36),
    coddyBlueMaterial,
  );
  smallBubble.position.set(-1.82, -2.32, 0.04);
  coddyLogo.add(smallBubble);

  const frontWordmark = createWordmarkMesh(whiteLetterMaterial);
  frontWordmark.position.set(0, -0.02, 0.37);
  coddyLogo.add(frontWordmark);

  // Back wordmark stays hidden behind the opaque disc unless tilted strongly.
  const backWordmark = createWordmarkMesh(whiteLetterMaterial);
  backWordmark.rotation.y = Math.PI;
  backWordmark.position.set(0, -0.02, -0.37);
  coddyLogo.add(backWordmark);

  // Subtle depth rings & orbiting beads around the CODDY emblem.
  const orbitAnimations = [];
  const addOrbit = ({ radius, tube, scaleY, rotation, speed, direction = 1, z, satellites = [] }) => {
    const orbit = new THREE.Group();
    orbit.rotation.set(...rotation);
    orbit.scale.y = scaleY;
    orbit.position.set(0.15, 0.12, z);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 20, 180), glassRingMaterial);
    orbit.add(ring);
    satellites.forEach((sat) => {
      const bead = new THREE.Mesh(new THREE.SphereGeometry(sat.size, 24, 18), sat.material);
      bead.position.set(Math.cos(sat.angle) * radius, Math.sin(sat.angle) * radius, 0);
      orbit.add(bead);
    });
    root.add(orbit);
    orbitAnimations.push({ orbit, speed, direction, baseRotation: orbit.rotation.clone() });
  };

  addOrbit({
    radius: 2.95,
    tube: 0.085,
    scaleY: 0.78,
    rotation: [0.35, -0.22, -0.25],
    speed: 0.16,
    direction: 1,
    z: 0.75,
    satellites: [
      { size: 0.14, material: cyanBeadMaterial, angle: 0.5 },
      { size: 0.1, material: silverBeadMaterial, angle: 2.9 },
      { size: 0.11, material: cyanBeadMaterial, angle: 4.9 },
    ],
  });

  addOrbit({
    radius: 3.35,
    tube: 0.07,
    scaleY: 0.84,
    rotation: [-0.3, 0.28, 0.32],
    speed: 0.11,
    direction: -1,
    z: -0.75,
    satellites: [
      { size: 0.11, material: silverBeadMaterial, angle: 1.4 },
      { size: 0.13, material: cyanBeadMaterial, angle: 3.9 },
    ],
  });

  const geometries = new Set();
  const materials = new Set();
  scene.traverse((object) => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    (Array.isArray(object.material) ? object.material : [object.material]).forEach((m) => materials.add(m));
  });

  return {
    scene,
    camera,
    renderer,
    composition,
    root,
    coddyLogo,
    interactiveLight,
    orbitAnimations,
    geometries,
    materials,
  };
}

export default function KidsHeroLogo3D() {
  const hostRef = useRef(null);
  const enableOrientationRef = useRef(null);
  const [needsIosPermission, setNeedsIosPermission] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let sceneData;
    try {
      sceneData = createCoddyScene(host);
    } catch (error) {
      console.error("Unable to initialize the CODDY 3D hero scene", error);
      return undefined;
    }

    const {
      scene,
      camera,
      renderer,
      composition,
      root,
      coddyLogo,
      interactiveLight,
      orbitAnimations,
    } = sceneData;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const input = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const sensorState = {
      active: false,
      baseX: null,
      baseY: null,
      listening: false,
    };

    const clock = new THREE.Clock();
    let frame = 0;
    let visible = true;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      const mobile = width < 640;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.35 : 1.75));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      camera.position.z = Math.max(11.4, 4.75 / (camera.aspect * Math.tan(verticalFov / 2)));
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const handleDeviceOrientation = (event) => {
      if (reducedMotion.matches) return;
      if (typeof event.beta !== "number" || typeof event.gamma !== "number") return;

      const raw = getScreenAdjustedTilt(event.beta, event.gamma);
      if (sensorState.baseX === null || sensorState.baseY === null) {
        sensorState.baseX = raw.x;
        sensorState.baseY = raw.y;
      }

      const dx = clamp(normalizeDeltaDeg(raw.x - sensorState.baseX), -MAX_TILT_DEG, MAX_TILT_DEG);
      const dy = clamp(normalizeDeltaDeg(raw.y - sensorState.baseY), -MAX_TILT_DEG, MAX_TILT_DEG);

      sensorState.active = true;
      input.targetX = dx / MAX_TILT_DEG;
      input.targetY = dy / MAX_TILT_DEG;
    };

    const attachOrientationListener = () => {
      if (sensorState.listening) return;
      window.addEventListener("deviceorientation", handleDeviceOrientation, { passive: true });
      sensorState.listening = true;
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch" || reducedMotion.matches || sensorState.active) return;
      const bounds = host.getBoundingClientRect();
      input.targetX = clamp(((event.clientX - bounds.left) / bounds.width - 0.5) * 2, -1, 1);
      input.targetY = clamp(((event.clientY - bounds.top) / bounds.height - 0.5) * 2, -1, 1);
    };

    const handlePointerLeave = () => {
      if (sensorState.active) return;
      input.targetX = 0;
      input.targetY = 0;
    };

    const hasOrientationApi = typeof window.DeviceOrientationEvent !== "undefined";
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    const requiresPermission =
      isTouchDevice &&
      hasOrientationApi &&
      typeof window.DeviceOrientationEvent.requestPermission === "function";

    if (requiresPermission) {
      setNeedsIosPermission(true);
      enableOrientationRef.current = async () => {
        try {
          const result = await window.DeviceOrientationEvent.requestPermission();
          if (result === "granted") {
            attachOrientationListener();
          }
        } catch {
          // Keep standard 3D animation if permission is declined or unavailable.
        } finally {
          setNeedsIosPermission(false);
        }
      };
    } else if (hasOrientationApi) {
      attachOrientationListener();
    }

    const animate = () => {
      frame = 0;
      if (!visible) return;
      const delta = Math.min(clock.getDelta(), 0.04);
      const elapsed = clock.elapsedTime;
      const ease = 1 - Math.exp(-5.5 * delta);

      input.x += (input.targetX - input.x) * ease;
      input.y += (input.targetY - input.y) * ease;

      const floatY = Math.sin(elapsed * 1.15) * 0.14;
      const floatX = Math.cos(elapsed * 0.72) * 0.06;
      const pulse = 1 + 0.025 * Math.sin(elapsed * 1.3);

      // Gentle ambient 3D rotation + smooth device tilt / pointer response.
      const ambientYaw = Math.sin(elapsed * 0.6) * 0.24;
      const ambientPitch = Math.cos(elapsed * 0.48) * 0.1;
      const ambientRoll = Math.sin(elapsed * 0.4) * 0.035;

      coddyLogo.scale.setScalar(pulse);
      coddyLogo.rotation.y = ambientYaw + input.x * 0.38;
      coddyLogo.rotation.x = ambientPitch + input.y * 0.26;
      coddyLogo.rotation.z = ambientRoll - input.x * 0.08;

      composition.position.x = floatX + input.x * 0.45;
      composition.position.y = floatY - input.y * 0.34;

      root.rotation.y += (input.x * 0.14 - root.rotation.y) * ease;
      root.rotation.x += (input.y * 0.1 - root.rotation.x) * ease;

      interactiveLight.position.x += (input.x * 3.2 - interactiveLight.position.x) * ease;
      interactiveLight.position.y += (-input.y * 2.4 - interactiveLight.position.y) * ease;

      orbitAnimations.forEach(({ orbit, speed, direction, baseRotation }) => {
        orbit.rotation.x = baseRotation.x + Math.sin(elapsed * speed * 0.4) * 0.06;
        orbit.rotation.y = baseRotation.y + Math.cos(elapsed * speed * 0.34) * 0.06;
        orbit.rotation.z = baseRotation.z + elapsed * speed * direction;
      });

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!reducedMotion.matches && visible && !frame) frame = requestAnimationFrame(animate);
      else if (reducedMotion.matches) renderer.render(scene, camera);
    };

    const handleVisibility = () => {
      visible = document.visibilityState === "visible";
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      startAnimation();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    resize();
    startAnimation();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      if (sensorState.listening) {
        window.removeEventListener("deviceorientation", handleDeviceOrientation);
      }
      document.removeEventListener("visibilitychange", handleVisibility);
      sceneData.geometries.forEach((geometry) => geometry.dispose());
      sceneData.materials.forEach((material) => material.dispose());
      scene.environment?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <div
        ref={hostRef}
        className={styles.stage}
        onClick={() => {
          if (needsIosPermission && enableOrientationRef.current) {
            enableOrientationRef.current();
          }
        }}
        role="img"
        aria-label="Анимированный 3D-логотип CODDY"
      />
      {needsIosPermission && (
        <button
          type="button"
          className={styles.tiltButton}
          onClick={() => enableOrientationRef.current?.()}
        >
          Включить управление наклоном
        </button>
      )}
    </div>
  );
}
