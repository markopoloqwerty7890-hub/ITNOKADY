"use client";

import { formatMoney } from "../../lib/coursePricing";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

/**
 * Компонент отображения цены, скидки или экономии с плавной GSAP-интерполяцией
 * при изменении значения, табличными цифрами (tabular-nums) и микро-импульсом.
 */
export default function AnimatedPrice({
  value,
  format = formatMoney,
  prefix = "",
  suffix = "",
  duration = 0.5,
  ease = "power3.out",
  decimals,
  pulse = true,
  pulseScale = 1.03,
  pulseDuration = 0.3,
  className = "",
  style,
  as: Component = "span",
  ...rest
}) {
  const { numberRef, initialText } = useAnimatedNumber(value, {
    duration,
    ease,
    decimals,
    format,
    prefix,
    suffix,
    pulse,
    pulseScale,
    pulseDuration,
  });

  return (
    <Component
      ref={numberRef}
      className={`inline-block origin-right whitespace-nowrap tabular-nums ${className}`.trim()}
      style={style}
      {...rest}
    >
      {initialText}
    </Component>
  );
}
