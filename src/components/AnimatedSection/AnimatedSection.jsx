"use client";

import { useScrollReveal } from "../../hooks/useScrollReveal";

/**
 * Обёртка для деликатного scroll-reveal: анимирует прямых детей каскадом
 * (или сам блок при single={true}) один раз при первом появлении в viewport.
 */
export default function AnimatedSection({
  children,
  className = "",
  y,
  stagger,
  duration,
  delay,
  start,
  single = false,
  as = "div",
  ...rest
}) {
  const ref = useScrollReveal({ y, stagger, duration, delay, start, single });
  const Tag = as;

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
