"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "../animations/gsap";

const LENIS_OPTIONS = {
  autoRaf: false,
  lerp: 0.1,
  smoothWheel: true,
  anchors: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
};

function LenisSync() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return undefined;

    const handleScroll = () => ScrollTrigger.update();
    const update = (time) => lenis.raf(time * 1000);

    const unsubscribe = lenis.on("scroll", handleScroll);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      unsubscribe();
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return undefined;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [lenis, pathname]);

  return null;
}

/**
 * Global Lenis smooth-scroll provider synchronized with GSAP ScrollTrigger.
 */
export default function LenisProvider({ children }) {
  return (
    <ReactLenis root autoRaf={false} options={LENIS_OPTIONS}>
      <LenisSync />
      {children}
    </ReactLenis>
  );
}
