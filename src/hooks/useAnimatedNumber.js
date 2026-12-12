"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "../animations/gsap";

function getDecimalPlaces(num) {
  if (!Number.isFinite(num)) return 0;
  const str = String(num);
  const dotIndex = str.indexOf(".");
  return dotIndex === -1 ? 0 : str.length - dotIndex - 1;
}

/**
 * Плавно интерполирует числовое значение при изменении (пропуская первый рендер)
 * через GSAP proxy-объект, обновляя textContent напрямую без лишних ререндеров.
 * Поддерживает микро-импульс (scale 1.03 → 1) и учитывает prefers-reduced-motion.
 */
export function useAnimatedNumber(
  targetValue,
  {
    duration = 0.5,
    ease = "power3.out",
    decimals,
    format,
    prefix = "",
    suffix = "",
    pulse = true,
    pulseScale = 1.03,
    pulseDuration = 0.3,
  } = {},
) {
  const numberRef = useRef(null);
  const proxyRef = useRef({ value: targetValue });
  const prevTargetRef = useRef(targetValue);
  const tweenRef = useRef(null);
  const pulseTweenRef = useRef(null);
  const hasMountedRef = useRef(false);

  const formatOutput = useCallback(
    (rawValue) => {
      const formatted = format ? format(rawValue) : String(rawValue);
      return `${prefix}${formatted}${suffix}`;
    },
    [format, prefix, suffix],
  );

  const formatOutputRef = useRef(formatOutput);
  useLayoutEffect(() => {
    formatOutputRef.current = formatOutput;
  }, [formatOutput]);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
      pulseTweenRef.current?.kill();
      pulseTweenRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const textEl = numberRef.current;
    if (!textEl) return;

    const formatNow = formatOutputRef.current;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      proxyRef.current.value = targetValue;
      prevTargetRef.current = targetValue;
      textEl.textContent = formatNow(targetValue);
      return;
    }

    if (Object.is(prevTargetRef.current, targetValue)) {
      return;
    }

    const from = proxyRef.current.value;
    prevTargetRef.current = targetValue;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReduced ||
      !Number.isFinite(targetValue) ||
      !Number.isFinite(from)
    ) {
      tweenRef.current?.kill();
      tweenRef.current = null;
      pulseTweenRef.current?.kill();
      pulseTweenRef.current = null;
      proxyRef.current.value = targetValue;
      textEl.textContent = formatNow(targetValue);
      return;
    }

    tweenRef.current?.kill();

    const precision =
      typeof decimals === "number"
        ? decimals
        : Math.max(getDecimalPlaces(from), getDecimalPlaces(targetValue));

    const roundForDisplay = (raw) =>
      precision > 0 ? Number(raw.toFixed(precision)) : Math.round(raw);

    // До отрисовки кадра удерживаем текущее значение, чтобы избежать скачка на конечную сумму
    textEl.textContent = formatNow(roundForDisplay(from));

    tweenRef.current = gsap.to(proxyRef.current, {
      value: targetValue,
      duration,
      ease,
      onUpdate: () => {
        if (!numberRef.current) return;
        numberRef.current.textContent = formatOutputRef.current(
          roundForDisplay(proxyRef.current.value),
        );
      },
      onComplete: () => {
        proxyRef.current.value = targetValue;
        if (numberRef.current) {
          numberRef.current.textContent = formatOutputRef.current(targetValue);
        }
        tweenRef.current = null;
      },
    });

    if (pulse) {
      pulseTweenRef.current?.kill();
      pulseTweenRef.current = gsap.fromTo(
        textEl,
        { scale: pulseScale },
        {
          scale: 1,
          duration: pulseDuration,
          ease: "power2.out",
          clearProps: "transform",
          onComplete: () => {
            pulseTweenRef.current = null;
          },
        },
      );
    }
  }, [targetValue, duration, ease, decimals, pulse, pulseScale, pulseDuration]);

  return {
    numberRef,
    initialText: formatOutput(targetValue),
  };
}
