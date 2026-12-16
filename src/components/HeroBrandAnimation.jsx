"use client";

import { useEffect, useRef } from "react";
import logoMark from "../assets/svg/logo.svg.svg";
import { getAssetSrc } from "../lib/asset-src";
import styles from "./HeroBrandAnimation.module.css";

const logoSrc = getAssetSrc(logoMark);
const POINTER_STYLE_VARS = [
  "--cursor-left",
  "--cursor-top",
  "--glow-opacity",
  "--outer-x",
  "--outer-y",
  "--middle-x",
  "--middle-y",
  "--inner-x",
  "--inner-y",
  "--brand-x",
  "--brand-y",
  "--particle-x",
  "--particle-y",
];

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
    const normalizedX = x / bounds.width - 0.5;
    const normalizedY = y / bounds.height - 0.5;

    pendingStylesRef.current = {
      "--cursor-left": `${x}px`,
      "--cursor-top": `${y}px`,
      "--glow-opacity": "1",
      "--outer-x": `${normalizedX * 12}px`,
      "--outer-y": `${normalizedY * 9}px`,
      "--middle-x": `${normalizedX * -20}px`,
      "--middle-y": `${normalizedY * -15}px`,
      "--inner-x": `${normalizedX * 8}px`,
      "--inner-y": `${normalizedY * 6}px`,
      "--brand-x": `${normalizedX * -7}px`,
      "--brand-y": `${normalizedY * -5}px`,
      "--particle-x": `${normalizedX * 9}px`,
      "--particle-y": `${normalizedY * 7}px`,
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
      aria-label="IT NOKADY — IT Education Academy"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.cursorGlow} aria-hidden="true" />
      <div className={`${styles.orbit} ${styles.orbitOuter}`} aria-hidden="true">
        <span className={`${styles.orbitNode} ${styles.nodeTop}`} />
        <span className={`${styles.orbitNode} ${styles.nodeBottom}`} />
      </div>
      <div className={`${styles.orbit} ${styles.orbitMiddle}`} aria-hidden="true">
        <span className={`${styles.orbitNode} ${styles.nodeRight}`} />
      </div>
      <div className={`${styles.orbit} ${styles.orbitInner}`} aria-hidden="true" />

      <span className={`${styles.particle} ${styles.particleOne}`} aria-hidden="true" />
      <span className={`${styles.particle} ${styles.particleTwo}`} aria-hidden="true" />
      <span className={`${styles.particle} ${styles.particleThree}`} aria-hidden="true" />
      <span className={`${styles.particle} ${styles.particleFour}`} aria-hidden="true" />

      <div className={styles.brand}>
        <div className={styles.lockup}>
          <div className={styles.logoHalo}>
            <img className={styles.logoMark} src={logoSrc} alt="" />
          </div>
          <p className={styles.wordmark}>IT NOKADY</p>
        </div>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.academy}>IT Education Academy</p>
      </div>
    </div>
  );
}
