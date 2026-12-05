"use client";

// Хук доступа к выбранным курсам. Работает в любом клиентском компоненте,
// Provider не нужен (см. src/lib/courseCartStore.js).
import { useMemo, useSyncExternalStore } from "react";
import {
  clearCart,
  getServerSnapshot,
  getSnapshot,
  removeCourse,
  setCourseModules,
  subscribe,
} from "../lib/courseCartStore";
import { calculatePricing } from "../lib/coursePricing";

export function useCourseCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // Расчёт пересчитывается автоматически при любом изменении выбора
  const pricing = useMemo(() => calculatePricing(items), [items]);

  return {
    items,
    pricing,
    has: (courseId) => items.some((item) => item.courseId === courseId),
    getModuleIds: (courseId) => items.find((item) => item.courseId === courseId)?.moduleIds ?? [],
    setCourseModules,
    removeCourse,
    clear: clearCart,
  };
}
