"use client";

import { useEffect, useRef } from "react";
import { gsap } from "../../animations/gsap";

function parseCounterValue(raw) {
  const str = String(raw);
  const match = str.match(/^([^\d-]*)(-?\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;
  const numericToken = match[2];
  const decimalPart = numericToken.split(/[.,]/)[1] ?? "";
  return {
    prefix: match[1],
    target: Number(numericToken.replace(",", ".")),
    suffix: match[3],
    decimals: decimalPart.length,
  };
}

/**
 * Scroll-triggered GSAP count-up animation for stat values like "1000+", "25+", "95%", "5".
 */
export default function AnimatedCounter({
  value,
  duration = 1.5,
  ease = "power3.out",
  start = "top 90%",
  as: Component = "span",
  className = "",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const parsed = parseCounterValue(value);
    if (!parsed || !Number.isFinite(parsed.target)) {
      el.textContent = String(value);
      return undefined;
    }

    const format = (num) => {
      const formatted =
        parsed.decimals > 0
          ? num.toFixed(parsed.decimals)
          : String(Math.round(num));
      return `${parsed.prefix}${formatted}${parsed.suffix}`;
    };

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const proxy = { current: 0 };
      el.textContent = format(0);

      gsap.to(proxy, {
        current: parsed.target,
        duration,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          el.textContent = format(proxy.current);
        },
        onComplete: () => {
          el.textContent = String(value);
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [value, duration, ease, start]);

  return (
    <Component
      ref={ref}
      className={`tabular-nums ${className}`.trim()}
      {...rest}
    >
      {value}
    </Component>
  );
}
