"use client";

// Хук доступа к выбранным курсам (корзине). Provider не нужен.
import { useMemo, useSyncExternalStore } from "react";
import {
  clearCart,
  getServerSnapshot,
  getSnapshot,
  removeCourse,
  removeDirection,
  setDirectionCourses,
  subscribe,
  toggleCourse,
} from "../lib/courseCartStore";
import { calculatePricing } from "../lib/coursePricing";

export function useCourseCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // Пересчитывается автоматически при любом изменении выбора
  const pricing = useMemo(() => calculatePricing(items), [items]);

  return {
    items,
    pricing,
    getSelected: (directionId) => items.find((item) => item.directionId === directionId)?.courseIds ?? [],
    toggleCourse,
    setDirectionCourses,
    removeCourse,
    removeDirection,
    clear: clearCart,
  };
}
