"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../animations/gsap";

/**
 * Деликатное появление смыслового блока или его дочерних элементов
 * при первом попадании в viewport (только composite-свойства: opacity + transform).
 * Учитывает prefers-reduced-motion.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const {
    y = 24,
    stagger = 0.09,
    duration = 0.7,
    delay = 0,
    ease = "power3.out",
    start = "top 88%",
    single = false,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets =
      !single && el.children.length > 0 ? Array.from(el.children) : [el];

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let tween = null;
      tween = gsap.from(targets, {
        opacity: 0,
        y,
        duration,
        delay,
        stagger: targets.length > 1 ? stagger : 0,
        ease,
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            const anim = self.animation || tween;
            if (anim && self.progress > 0 && anim.progress() === 0) {
              anim.play();
            }
          },
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [y, stagger, duration, delay, ease, start, single]);

  return ref;
}
