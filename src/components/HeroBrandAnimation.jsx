"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import styles from "./HeroBrandAnimation.module.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function makeTube(points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 28, radius, 8, false), material);
}

function addCodeMark(group, material, type) {
  const paths = type === "brackets"
    ? [
        [[-0.1, 0.16, 0.12], [-0.21, 0, 0.12], [-0.1, -0.16, 0.12]],
        [[0.08, 0.18, 0.12], [-0.08, -0.18, 0.12]],
        [[0.1, 0.16, 0.12], [0.21, 0, 0.12], [0.1, -0.16, 0.12]],
      ]
    : type === "angles"
      ? [
          [[-0.04, 0.17, 0.12], [-0.2, 0, 0.12], [-0.04, -0.17, 0.12]],
          [[0.04, 0.17, 0.12], [0.2, 0, 0.12], [0.04, -0.17, 0.12]],
        ]
      : type === "hash"
        ? [
            [[-0.08, 0.2, 0.12], [-0.15, -0.2, 0.12]],
            [[0.12, 0.2, 0.12], [0.05, -0.2, 0.12]],
            [[-0.21, 0.07, 0.12], [0.21, 0.07, 0.12]],
            [[-0.21, -0.07, 0.12], [0.21, -0.07, 0.12]],
          ]
        : [
            [[-0.08, 0.17, 0.12], [-0.17, 0.14, 0.12], [-0.15, 0.04, 0.12], [-0.08, 0, 0.12], [-0.15, -0.04, 0.12], [-0.17, -0.14, 0.12], [-0.08, -0.17, 0.12]],
            [[0.08, 0.17, 0.12], [0.17, 0.14, 0.12], [0.15, 0.04, 0.12], [0.08, 0, 0.12], [0.15, -0.04, 0.12], [0.17, -0.14, 0.12], [0.08, -0.17, 0.12]],
          ];

  paths.forEach((path) => group.add(makeTube(path, 0.026, material)));
}

function createScene(host) {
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
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.className = styles.canvas;
  host.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.035).texture;
  scene.environment = environment;
  pmrem.dispose();
  room.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
    else object.material?.dispose();
  });

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(0, 0, 14);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xfff8f6, 0x241217, 1.55));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
  keyLight.position.set(-4.5, 6, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xdce9ff, 2.7);
  rimLight.position.set(5, 2, -4);
  scene.add(rimLight);
  const redLight = new THREE.PointLight(0xff102d, 42, 15, 2);
  redLight.position.set(-2.8, -1.5, 4.5);
  scene.add(redLight);
  const pointerLight = new THREE.PointLight(0xff5264, 22, 10, 2);
  pointerLight.position.set(0, 0, 5);
  scene.add(pointerLight);
  const triangleHighlightLight = new THREE.PointLight(0xffffff, 120, 10, 2);
  triangleHighlightLight.position.set(0, 0, 4.5);
  triangleHighlightLight.layers.set(1);
  scene.add(triangleHighlightLight);

  const composition = new THREE.Group();
  composition.scale.setScalar(1.75);
  scene.add(composition);
  const root = new THREE.Group();
  composition.add(root);

  const redMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe50922,
    metalness: 0.48,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.35,
  });
  const darkMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x090b10,
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.65,
  });
  const silverMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xdce2e9,
    metalness: 0.92,
    roughness: 0.16,
    clearcoat: 0.9,
    envMapIntensity: 1.8,
  });
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x8c939d,
    metalness: 0.12,
    roughness: 0.1,
    transmission: 0.72,
    thickness: 0.55,
    ior: 1.38,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.6,
  });
  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf2f5fa,
    metalness: 0.55,
    roughness: 0.12,
    clearcoat: 1,
    envMapIntensity: 1.8,
  });
  const grayTileMaterial = accentMaterial.clone();
  grayTileMaterial.color.set(0xaeb4bd);
  const brandRedMaterial = redMaterial.clone();
  brandRedMaterial.color.set(0x78040c);
  brandRedMaterial.metalness = 0.02;
  brandRedMaterial.roughness = 0.32;
  brandRedMaterial.clearcoat = 0.68;
  brandRedMaterial.envMapIntensity = 0.22;
const brandBlackMaterial = darkMaterial.clone();
brandBlackMaterial.color.set(0x080808);
brandBlackMaterial.metalness = 0.25;
brandBlackMaterial.roughness = 0.16;
brandBlackMaterial.clearcoat = 1;
brandBlackMaterial.clearcoatRoughness = 0.05;
brandBlackMaterial.envMapIntensity = 1.5;
const triangleMaterial = brandBlackMaterial.clone();
triangleMaterial.color.set(0x080808);
triangleMaterial.metalness = 0.08;
triangleMaterial.roughness = 0.12;
triangleMaterial.clearcoat = 1;
triangleMaterial.clearcoatRoughness = 0.01;
triangleMaterial.specularIntensity = 1;
triangleMaterial.specularColor.set(0xffffff);
triangleMaterial.envMapIntensity = 2;

  // Build the center mark from beveled Three.js meshes rather than an image texture.
  // Logo and decorations share the composition parent, while their local orbit
  // transforms stay independent.
  const centerLogo = new THREE.Group();
  centerLogo.position.set(0, 0.12, 2.05);
  centerLogo.scale.setScalar(1.04);
  centerLogo.rotation.set(0.22, -0.28, -0.08);
  composition.add(centerLogo);

  const brandSquareGeometry = new RoundedBoxGeometry(1.58, 1.59, 1.1, 20, 0.52);
  const upperRedMark = new THREE.Mesh(brandSquareGeometry, brandRedMaterial);
  upperRedMark.position.set(-0.81, 0.79, -0.01);
  centerLogo.add(upperRedMark);

  const lowerRedMark = new THREE.Mesh(brandSquareGeometry, brandRedMaterial);
  lowerRedMark.position.set(0.8, -0.8, -0.01);
  centerLogo.add(lowerRedMark);

  const blackCircleMark = new THREE.Mesh(new THREE.SphereGeometry(0.47, 48, 36), brandBlackMaterial);
  blackCircleMark.position.set(-1.03, -0.95, 0.24);
  blackCircleMark.scale.z = 0.64;
  centerLogo.add(blackCircleMark);

  const triangleShape = new THREE.Shape();
  triangleShape.moveTo(0.34, 1.52);
  triangleShape.lineTo(1.47, 1.52);
  triangleShape.lineTo(1.47, 0.36);
  triangleShape.closePath();
  const triangleGeometry = new THREE.ExtrudeGeometry(triangleShape, {
    depth: 0.38,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 4,
    steps: 1,
  });
  const blackTriangleMark = new THREE.Mesh(triangleGeometry, triangleMaterial);
  blackTriangleMark.position.z = 0.04;
  blackTriangleMark.layers.enable(1);
  centerLogo.add(blackTriangleMark);

  const redSphereMaterial = redMaterial.clone();
  redSphereMaterial.color.set(0xf10a25);

  const orbitAnimations = [];
  const orbitingCards = [];
  const orbitingSpheres = [];
  const addOrbit = ({ radius, tube, scaleY, rotation, speed, direction = 1, positionY = 0, positionZ, foreground = false, geometry, satellites = [] }) => {
    const orbit = new THREE.Group();
    orbit.rotation.set(...rotation);
    orbit.scale.y = scaleY;
    orbit.position.set(0, positionY, positionZ);
    const ring = new THREE.Mesh(geometry ?? new THREE.TorusGeometry(radius, tube, 24, 240), glassMaterial);
    orbit.add(ring);
    satellites.forEach((satellite) => {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(satellite.size, 32, 24), satellite.material);
      sphere.position.set(Math.cos(satellite.angle) * radius, Math.sin(satellite.angle) * radius, 0);
      orbit.add(sphere);
    });
    (foreground ? composition : root).add(orbit);
    orbitAnimations.push({
      orbit,
      speed,
      direction,
      foreground,
      baseRotation: orbit.rotation.clone(),
    });
    return orbit;
  };

  addOrbit({
    radius: 2.7,
    tube: 0.14,
    scaleY: 0.82,
    rotation: [0, 0, -0.3],
    speed: 0.13,
    positionZ: 3.65,
    foreground: true,
    satellites: [
      { size: 0.17, material: redSphereMaterial, angle: 0.65 },
      { size: 0.13, material: darkMaterial, angle: 2.8 },
      { size: 0.12, material: redSphereMaterial, angle: 4.7 },
    ],
  });
  // The rounded 3D ring is centered on the logo and tilted through its depth,
  // so its near and far arcs pass in front of and behind the mark respectively.
  addOrbit({
    radius: 2.75,
    tube: 0.16,
    scaleY: 1,
    rotation: [0.52, 0.12, 0.18],
    speed: 0.095,
    direction: -1,
    positionY: 0.12,
    positionZ: 2.05,
    foreground: true,
    satellites: [
      { size: 0.14, material: darkMaterial, angle: 3.3 },
      { size: 0.12, material: redSphereMaterial, angle: 1.3 },
      { size: 0.11, material: darkMaterial, angle: 5.2 },
    ],
  });

  const addCodeCard = ({ angle, speed, spin, mark, size = 0.68, radius = 3.35, verticalScale = 0.66, plateMaterial = accentMaterial }) => {
    const card = new THREE.Group();
    const plate = new THREE.Mesh(
      new RoundedBoxGeometry(size, size, 0.16, 8, 0.1),
      plateMaterial,
    );
    card.add(plate);
    addCodeMark(card, redSphereMaterial, mark);
    card.rotation.set(0.12, -0.1, angle * 0.12);
    root.add(card);
    orbitingCards.push({
      card,
      angle,
      speed,
      spin,
      radius,
      verticalScale,
      size,
      tiltX: 0.12,
      tiltY: -0.1,
      baseRotation: angle * 0.12,
    });
  };

  addCodeCard({ angle: 2.4, speed: 0.15, spin: 0.12, mark: "brackets" });
  addCodeCard({ angle: -0.72, speed: -0.13, spin: -0.1, mark: "braces" });
  addCodeCard({ angle: 0.35, speed: -0.11, spin: 0.1, mark: "angles", size: 0.7, radius: 3.95, verticalScale: 0.62, plateMaterial: grayTileMaterial });
  addCodeCard({ angle: 3.9, speed: 0.12, spin: -0.1, mark: "hash", size: 0.7, radius: 3.95, verticalScale: 0.62, plateMaterial: grayTileMaterial });

  const addOrbitingSphere = ({ size, material, angle, speed, radius, verticalScale, z, spin, phase }) => {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(size, 24, 18), material);
    root.add(sphere);
    orbitingSpheres.push({ sphere, angle, speed, radius, verticalScale, z, spin, phase });
  };

  addOrbitingSphere({ size: 0.095, material: redSphereMaterial, angle: 0.7, speed: 0.22, radius: 3.05, verticalScale: 0.92, z: -0.35, spin: 0.8, phase: 0.2 });
  addOrbitingSphere({ size: 0.11, material: darkMaterial, angle: 2.1, speed: -0.18, radius: 3.45, verticalScale: 0.62, z: 2.15, spin: -0.65, phase: 1.4 });
  addOrbitingSphere({ size: 0.08, material: redSphereMaterial, angle: 3.7, speed: 0.16, radius: 4.1, verticalScale: 0.74, z: 0.45, spin: 0.9, phase: 2.8 });
  addOrbitingSphere({ size: 0.09, material: darkMaterial, angle: 5.2, speed: -0.24, radius: 3.8, verticalScale: 0.84, z: -0.45, spin: 0.6, phase: 4.1 });
  addOrbitingSphere({ size: 0.105, material: redSphereMaterial, angle: 4.8, speed: 0.13, radius: 3.15, verticalScale: 0.58, z: 1.95, spin: -0.75, phase: 5.3 });

  const geometries = new Set();
  const materials = new Set();
  scene.traverse((object) => {
    if (!object.isMesh) return;
    geometries.add(object.geometry);
    (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => materials.add(material));
  });

  return {
    scene,
    camera,
    renderer,
    root,
    composition,
    centerLogo,
    redLight: pointerLight,
    triangleHighlightLight,
    orbitAnimations,
    orbitingCards,
    orbitingSpheres,
    geometries,
    materials,
  };
}

export default function HeroBrandAnimation({ className = "" }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let sceneData;
    try {
      sceneData = createScene(host);
    } catch (error) {
      console.error("Unable to initialize the IT NOKADY 3D hero scene", error);
      return undefined;
    }

    const { scene, camera, renderer, composition, centerLogo, redLight, triangleHighlightLight, orbitAnimations, orbitingCards, orbitingSpheres } = sceneData;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const activePointers = new Map();
    const drag = { active: false, lastX: 0, lastY: 0 };
    const initialRotation = composition.rotation.clone();
    let returningToOrigin = false;
    const clock = new THREE.Clock();
    let frame = 0;
    let visible = true;

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      const mobile = width < 640;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.7));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const verticalHalfAngle = verticalFov / 2;
const halfSceneExtent = width < 1024 ? 8.5 : 8.0;

camera.position.z = Math.max(
  20.5,
  halfSceneExtent / Math.tan(verticalHalfAngle),
  halfSceneExtent / (camera.aspect * Math.tan(verticalHalfAngle)),
);
      camera.updateProjectionMatrix();
      const visibleWorldHeight = 2 * camera.position.z * Math.tan(verticalHalfAngle);
      composition.position.y = width < 1024 ? 0 : visibleWorldHeight * (50 / height);
      renderer.render(scene, camera);
    };

    const endDrag = (event) => {
      if (!activePointers.has(event.pointerId)) return;
      activePointers.delete(event.pointerId);
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
      if (activePointers.size === 1) {
        const remaining = activePointers.values().next().value;
        drag.lastX = remaining.x;
        drag.lastY = remaining.y;
        drag.active = true;
      } else {
        drag.active = false;
        returningToOrigin = true;
        if (reducedMotion.matches) {
          composition.rotation.copy(initialRotation);
          renderer.render(scene, camera);
        }
      }
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      returningToOrigin = false;
      activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      host.setPointerCapture(event.pointerId);
      pointer.targetX = 0;
      pointer.targetY = 0;
      if (activePointers.size === 1) {
        drag.active = true;
        drag.lastX = event.clientX;
        drag.lastY = event.clientY;
      } else if (activePointers.size === 2) {
        drag.active = false;
      }
      host.classList.add(styles.dragging);
    };

    const trackPointerLight = (event) => {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      const bounds = host.getBoundingClientRect();
      pointer.targetX = clamp(((event.clientX - bounds.left) / bounds.width - 0.5) * 2, -1, 1);
      pointer.targetY = clamp(((event.clientY - bounds.top) / bounds.height - 0.5) * 2, -1, 1);
    };

    const handlePointerMove = (event) => {
      const active = activePointers.get(event.pointerId);
      if (active) {
        trackPointerLight(event);
        active.x = event.clientX;
        active.y = event.clientY;
        if (activePointers.size >= 2) {
          return;
        }

        if (!drag.active) return;
        const deltaX = event.clientX - drag.lastX;
        const deltaY = event.clientY - drag.lastY;
        const rotationX = deltaY * 0.006;
        const rotationY = deltaX * 0.006;
        composition.rotation.x += rotationX;
        composition.rotation.y += rotationY;
        drag.lastX = event.clientX;
        drag.lastY = event.clientY;
        renderer.render(scene, camera);
        return;
      }

      trackPointerLight(event);
    };

    const handlePointerUp = (event) => {
      endDrag(event);
      if (activePointers.size === 0) host.classList.remove(styles.dragging);
    };

    const handlePointerCancel = (event) => {
      endDrag(event);
      host.classList.remove(styles.dragging);
    };

    const handlePointerLeave = () => {
      if (activePointers.size) return;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const resetView = () => {
      composition.rotation.copy(initialRotation);
      returningToOrigin = false;
      activePointers.clear();
      drag.active = false;
      host.classList.remove(styles.dragging);
      renderer.render(scene, camera);
    };

    const handleDoubleClick = (event) => {
      event.preventDefault();
      resetView();
    };

    const animate = () => {
      frame = 0;
      if (!visible) return;
      const delta = Math.min(clock.getDelta(), 0.04);
      const elapsed = clock.elapsedTime;
      const ease = 1 - Math.exp(-5 * delta);
      const logoPulse = 1 + 0.03 - 0.03 * Math.cos(elapsed * 1.15);
      centerLogo.scale.setScalar(1.04 * logoPulse);
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;

      redLight.position.x += (pointer.x * 3.4 - redLight.position.x) * ease;
      redLight.position.y += (pointer.y * -2.2 - redLight.position.y) * ease;
      triangleHighlightLight.position.x += (pointer.x * 3.4 - triangleHighlightLight.position.x) * ease;
      triangleHighlightLight.position.y += (pointer.y * -2.2 - triangleHighlightLight.position.y) * ease;

      if (returningToOrigin && !drag.active) {
        const returnEase = 1 - Math.exp(-6 * delta);
        composition.rotation.x += (initialRotation.x - composition.rotation.x) * returnEase;
        const yDifference = Math.atan2(
          Math.sin(initialRotation.y - composition.rotation.y),
          Math.cos(initialRotation.y - composition.rotation.y),
        );
        composition.rotation.y += yDifference * returnEase;
        composition.rotation.z += (initialRotation.z - composition.rotation.z) * returnEase;
        if (Math.abs(composition.rotation.x - initialRotation.x) < 0.001
          && Math.abs(yDifference) < 0.001
          && Math.abs(composition.rotation.z - initialRotation.z) < 0.001) {
          composition.rotation.copy(initialRotation);
          returningToOrigin = false;
        }
      }

      orbitAnimations.forEach(({ orbit, speed, direction, foreground, baseRotation }) => {
        orbit.rotation.x = foreground
          ? baseRotation.x
          : baseRotation.x + Math.sin(elapsed * speed * 0.36) * 0.035;
        orbit.rotation.y = foreground
          ? baseRotation.y
          : baseRotation.y + Math.cos(elapsed * speed * 0.3) * 0.04;
        orbit.rotation.z = baseRotation.z + elapsed * speed * direction;
      });

      orbitingCards.forEach((item) => {
        const angle = item.angle + elapsed * item.speed;
        const distance = camera.position.z - 1.5;
        const halfHeight = distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const halfWidth = halfHeight * camera.aspect;
        const padding = item.size * 0.72 + 0.08;
        const horizontalScale = (halfWidth / composition.scale.x - padding - 0.18) / item.radius;
        const verticalScale = (
          (halfHeight - Math.abs(composition.position.y)) / composition.scale.y - padding - 0.18
        )
          / (item.radius * item.verticalScale);
        const orbitScale = clamp(Math.min(1, horizontalScale, verticalScale), 0.25, 1);
        item.card.position.set(
          Math.cos(angle) * item.radius * orbitScale,
          Math.sin(angle) * item.radius * item.verticalScale * orbitScale,
          1.5,
        );
        item.card.rotation.set(item.tiltX, item.tiltY, item.baseRotation + elapsed * item.spin);
      });

      orbitingSpheres.forEach((item) => {
        const angle = item.angle + elapsed * item.speed;
        const distance = camera.position.z - item.z;
        const halfHeight = distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const halfWidth = halfHeight * camera.aspect;
        const padding = item.size + 0.12;
        const horizontalScale = (halfWidth / composition.scale.x - padding) / item.radius;
        const verticalScale = (
          (halfHeight - Math.abs(composition.position.y)) / composition.scale.y - padding
        ) / (item.radius * item.verticalScale);
        const orbitScale = clamp(Math.min(1, horizontalScale, verticalScale), 0.25, 1);
        item.sphere.position.set(
          Math.cos(angle) * item.radius * orbitScale,
          Math.sin(angle) * item.radius * item.verticalScale * orbitScale,
          item.z + Math.sin(elapsed * item.speed * 0.7 + item.phase) * 0.12,
        );
        item.sphere.rotation.set(elapsed * item.spin, elapsed * item.spin * 0.7, elapsed * item.spin * 0.45);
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
    host.addEventListener("pointerdown", handlePointerDown, { passive: false });
    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerup", handlePointerUp);
    host.addEventListener("pointercancel", handlePointerCancel);
    host.addEventListener("lostpointercapture", handlePointerCancel);
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    host.addEventListener("dblclick", handleDoubleClick);
    document.addEventListener("visibilitychange", handleVisibility);
    resize();
    startAnimation();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointerdown", handlePointerDown);
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerup", handlePointerUp);
      host.removeEventListener("pointercancel", handlePointerCancel);
      host.removeEventListener("lostpointercapture", handlePointerCancel);
      host.removeEventListener("pointerleave", handlePointerLeave);
      host.removeEventListener("dblclick", handleDoubleClick);
      document.removeEventListener("visibilitychange", handleVisibility);
      sceneData.geometries.forEach((geometry) => geometry.dispose());
      sceneData.materials.forEach((material) => material.dispose());
      scene.environment?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={`${styles.stage} ${className}`.trim()}
      role="group"
      aria-label="Интерактивная 3D-композиция IT NOKADY. Перетаскивайте мышью или пальцем для поворота. Масштаб не изменяется."
    />
  );
}
