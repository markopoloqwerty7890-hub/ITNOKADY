"use client";

// Открытие курса с экраном загрузки.
// Нажатие на иконку → показывается загрузка → ровно через 1000 мс переход
// на /courses/<id>. Пока идёт загрузка, повторные нажатия блокируются.
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getDirectionById } from "../constants/coursesCatalog";

export const COURSE_LOADING_MS = 1000; // ← длительность экрана загрузки
const UNLOCK_FALLBACK_MS = 10000; // если переход завис — снять блокировку

export function useCourseOpener() {
  const router = useRouter();
  const [loadingCourseId, setLoadingCourseId] = useState(null);
  const lockRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef;
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const openCourse = useCallback(
    (courseId) => {
      if (lockRef.current || !getDirectionById(courseId)) return; // защита от повторных кликов
      lockRef.current = true;
      setLoadingCourseId(courseId);

      timersRef.current.push(
        setTimeout(() => router.push(`/courses/${courseId}`), COURSE_LOADING_MS),
        setTimeout(() => {
          lockRef.current = false;
          setLoadingCourseId(null);
        }, UNLOCK_FALLBACK_MS),
      );
    },
    [router],
  );

  return { openCourse, loadingCourseId, isLoading: loadingCourseId !== null };
}
