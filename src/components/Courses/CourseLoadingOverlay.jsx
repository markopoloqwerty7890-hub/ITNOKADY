"use client";

// Полноэкранная загрузка с большой SVG-эмблемой выбранного курса.
// Показывается, пока courseId не null (управляет useCourseOpener).
// Рисуется через портал в <body>, чтобы position:fixed не ломался
// из-за transform у родительских секций (анимации GSAP).
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { getDirectionById } from "../../constants/coursesCatalog";
import CourseEmblem from "./CourseEmblem";
import "./courses-system.css";

export default function CourseLoadingOverlay({ courseId }) {
  useEffect(() => {
    if (!courseId) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // блокируем прокрутку на время загрузки
    return () => {
      document.body.style.overflow = previous;
    };
  }, [courseId]);

  if (!courseId || typeof document === "undefined") return null;
  const course = getDirectionById(courseId);

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-label={`Загрузка курса ${course?.title ?? ""}`}
      data-testid="course-loading-overlay"
      className="course-loading-overlay fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-white"
    >
      <div className="course-loading-emblem relative flex h-[min(52vw,260px)] w-[min(52vw,260px)] items-center justify-center">
        <span
          aria-hidden="true"
          className="course-loading-ring absolute inset-[-18px] rounded-full border-4 border-[#D30B22]/15 border-t-[#D30B22]"
        />
        <CourseEmblem courseId={courseId} className="h-full w-full" />
      </div>
      <p className="course-loading-text text-lg font-medium text-black">
        {course?.title}
      </p>
    </div>,
    document.body,
  );
}
