"use client";

import { useTilt } from "../../hooks/useTilt";

/**
 * Reusable 3D tilt wrapper with cursor-following radial glare.
 */
export default function TiltCard({
  as: Component = "div",
  children,
  className = "",
  maxTilt = 14,
  lift = -4,
  disabled = false,
  onMouseMove,
  onMouseLeave,
  ...rest
}) {
  const {
    ref,
    onMouseMove: handleTiltMove,
    onMouseLeave: handleTiltLeave,
  } = useTilt({ maxTilt, lift, disabled });

  const handleMouseMove = (event) => {
    handleTiltMove(event);
    onMouseMove?.(event);
  };

  const handleMouseLeave = (event) => {
    handleTiltLeave(event);
    onMouseLeave?.(event);
  };

  const combinedClassName = disabled
    ? className
    : `tilt-card ${className}`.trim();

  return (
    <Component
      ref={ref}
      className={combinedClassName}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Component>
  );
}
