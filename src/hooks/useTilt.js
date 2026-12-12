"use client";

import { useCallback, useEffect, useRef } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function isTiltSupported() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return (
    window.matchMedia(FINE_POINTER_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

/**
 * Tracks cursor position inside a card and applies 3D perspective tilt plus
 * `--gx` / `--gy` CSS variables for the dynamic glare overlay.
 */
export function useTilt({ maxTilt = 14, lift = -4, disabled = false } = {}) {
  const ref = useRef(null);
  const rafIdRef = useRef(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const syncAvailability = () => {
      const allowed = !disabled && isTiltSupported();
      enabledRef.current = allowed;
      if (!allowed && ref.current) {
        ref.current.style.transform = "";
      }
    };

    syncAvailability();

    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const pointerMedia = window.matchMedia(FINE_POINTER_QUERY);
    const motionMedia = window.matchMedia(REDUCED_MOTION_QUERY);

    pointerMedia.addEventListener("change", syncAvailability);
    motionMedia.addEventListener("change", syncAvailability);

    return () => {
      pointerMedia.removeEventListener("change", syncAvailability);
      motionMedia.removeEventListener("change", syncAvailability);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [disabled]);

  const onMouseMove = useCallback(
    (event) => {
      if (!enabledRef.current || !ref.current) return;

      const { clientX, clientY } = event;

      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const element = ref.current;
        if (!element || !enabledRef.current) return;

        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const y = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

        const rotateY = ((x - 0.5) * maxTilt).toFixed(2);
        const rotateX = ((0.5 - y) * maxTilt).toFixed(2);

        element.style.setProperty("--gx", `${(x * 100).toFixed(2)}%`);
        element.style.setProperty("--gy", `${(y * 100).toFixed(2)}%`);
        element.style.transform = `perspective(800px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(${lift}px)`;
      });
    },
    [maxTilt, lift]
  );

  const onMouseLeave = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
