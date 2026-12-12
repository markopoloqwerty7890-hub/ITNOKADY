"use client";

import { useCallback, useLayoutEffect, useRef } from "react";

/**
 * Measures the active tab button relative to its `tablist` container using
 * `getBoundingClientRect()` (accounting for container borders and ancestor scaling)
 * and positions a sliding background pill without animating the initial mount.
 */
export function useSlidingTabIndicator(activeKey) {
  const listRef = useRef(null);
  const indicatorRef = useRef(null);
  const tabRefs = useRef(new Map());
  const refCallbacksRef = useRef(new Map());
  const readyRafRef = useRef(null);
  const hasInitializedRef = useRef(false);

  const registerTab = useCallback((key) => {
    let callback = refCallbacksRef.current.get(key);
    if (!callback) {
      callback = (node) => {
        if (node) {
          tabRefs.current.set(key, node);
        } else {
          tabRefs.current.delete(key);
        }
      };
      refCallbacksRef.current.set(key, callback);
    }
    return callback;
  }, []);

  const syncPosition = useCallback(
    ({ immediate = false } = {}) => {
      const list = listRef.current;
      const indicator = indicatorRef.current;
      if (!list || !indicator) return;

      const activeTab =
        tabRefs.current.get(activeKey) ??
        list.querySelector('[role="tab"][aria-selected="true"]');
      if (!activeTab) return;

      const suppressTransition =
        immediate && indicator.dataset.ready === "true";

      if (suppressTransition) {
        indicator.style.transition = "none";
      }

      const listRect = list.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      if (!listRect.width || !tabRect.width) return;

      // Normalize by current container scale so ancestors with `scale()` or 3D tilt
      // do not distort local CSS pixel coordinates inside `tablist`.
      const scaleX =
        list.offsetWidth > 0 ? listRect.width / list.offsetWidth : 1;
      const scaleY =
        list.offsetHeight > 0 ? listRect.height / list.offsetHeight : 1;

      const x = (tabRect.left - listRect.left - list.clientLeft * scaleX) / scaleX;
      const y = (tabRect.top - listRect.top - list.clientTop * scaleY) / scaleY;
      const width = tabRect.width / scaleX;
      const height = tabRect.height / scaleY;

      indicator.style.width = `${width}px`;
      indicator.style.height = `${height}px`;
      indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (suppressTransition) {
        void indicator.offsetWidth;
        indicator.style.transition = "";
      }
    },
    [activeKey]
  );

  useLayoutEffect(() => {
    const isInitial = !hasInitializedRef.current;
    syncPosition({ immediate: isInitial });

    if (isInitial) {
      hasInitializedRef.current = true;
      if (readyRafRef.current !== null) {
        cancelAnimationFrame(readyRafRef.current);
      }
      readyRafRef.current = requestAnimationFrame(() => {
        readyRafRef.current = requestAnimationFrame(() => {
          readyRafRef.current = null;
          if (indicatorRef.current) {
            indicatorRef.current.dataset.ready = "true";
          }
        });
      });
    }
  }, [syncPosition]);

  useLayoutEffect(() => {
    const container = listRef.current;
    if (!container) return undefined;

    const handleImmediateSync = () => syncPosition({ immediate: true });

    let observer;
    if (typeof ResizeObserver === "function") {
      observer = new ResizeObserver(handleImmediateSync);
      observer.observe(container);
      tabRefs.current.forEach((tabNode) => observer.observe(tabNode));
    }

    window.addEventListener("resize", handleImmediateSync);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          handleImmediateSync();
        }
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", handleImmediateSync);
      if (readyRafRef.current !== null) {
        cancelAnimationFrame(readyRafRef.current);
        readyRafRef.current = null;
      }
    };
  }, [syncPosition]);

  return { listRef, indicatorRef, registerTab };
}
