"use client";

import { useEffect, useRef } from "react";
import logoMark from "../assets/svg/logo.svg.svg";
import { getAssetSrc } from "../lib/asset-src";
import styles from "./HeroBrandAnimation.module.css";

const logoSrc = getAssetSrc(logoMark);
const POINTER_STYLE_VARS = ["--pointer-x", "--pointer-y", "--tilt-x", "--tilt-y"];

function Cube({ className = "" }) {
  return (
    <span className={`${styles.cube} ${className}`} aria-hidden="true">
      <span className={`${styles.cubeFace} ${styles.cubeFront}`} />
      <span className={`${styles.cubeFace} ${styles.cubeTop}`} />
      <span className={`${styles.cubeFace} ${styles.cubeSide}`} />
      <span className={styles.cubeCore} />
    </span>
  );
}

function Orbit({ className, children, duration }) {
  return (
    <div className={`${styles.orbit} ${className}`} aria-hidden="true">
      <div className={styles.orbitTrack} style={{ "--orbit-duration": duration }}>
        {children}
      </div>
    </div>
  );
}

export default function HeroBrandAnimation() {
  const stageRef = useRef(null);
  const frameRef = useRef(0);
  const pendingStylesRef = useRef(null);

  useEffect(() => () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
  }, []);

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    const bounds = stage.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const normalizedX = (x / bounds.width - 0.5) * 2;
    const normalizedY = (y / bounds.height - 0.5) * 2;

    pendingStylesRef.current = {
      "--pointer-x": `${x}px`,
      "--pointer-y": `${y}px`,
      "--tilt-x": `${normalizedY * -5}deg`,
      "--tilt-y": `${normalizedX * 7}deg`,
    };

    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      Object.entries(pendingStylesRef.current ?? {}).forEach(([name, value]) => {
        stage.style.setProperty(name, value);
      });
      frameRef.current = 0;
    });
  };

  const handlePointerLeave = () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    pendingStylesRef.current = null;
    POINTER_STYLE_VARS.forEach((name) => stageRef.current?.style.removeProperty(name));
  };

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      role="img"
      aria-label="3D-анимация логотипа IT NOKADY — IT Education Academy"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.pointerLight} />
        <div className={styles.ambientGlow} />
        <Orbit className={styles.orbitOuter} duration="23s">
          <Cube className={`${styles.satellite} ${styles.satelliteCube}`} />
          <span className={`${styles.glossSphere} ${styles.satellite} ${styles.satelliteDark}`} />
          <span className={`${styles.glassOrb} ${styles.satellite} ${styles.satelliteGlass}`} />
        </Orbit>
        <Orbit className={styles.orbitMiddle} duration="17s">
          <span className={`${styles.glossSphere} ${styles.satellite} ${styles.satelliteRed}`} />
          <span className={`${styles.metalOrb} ${styles.satellite} ${styles.satelliteMetal}`} />
          <span className={`${styles.techTile} ${styles.satellite} ${styles.satelliteCode}`}>
            &lt;/&gt;
          </span>
        </Orbit>
        <Orbit className={styles.orbitInner} duration="29s">
          <Cube className={`${styles.satellite} ${styles.satelliteSmallCube}`} />
          <span className={`${styles.glossSphere} ${styles.satellite} ${styles.satelliteSmallDark}`} />
        </Orbit>

        <span className={`${styles.spark} ${styles.sparkOne}`} />
        <span className={`${styles.spark} ${styles.sparkTwo}`} />
        <span className={`${styles.spark} ${styles.sparkThree}`} />

        <div className={styles.brand}>
          <div className={styles.logoHalo}>
            <span className={styles.haloOrbit} />
            <img className={styles.logoMark} src={logoSrc} alt="" />
          </div>
          <p className={styles.wordmark}>IT NOKADY</p>
          <span className={styles.rule} />
          <p className={styles.academy}>IT Education Academy</p>
        </div>
      </div>
    </div>
  );
}
