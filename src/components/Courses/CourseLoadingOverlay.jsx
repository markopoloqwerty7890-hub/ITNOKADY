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

const DEFAULT_RING_COLOR = "#D30B22";

export default function CourseLoadingOverlay({
  courseId,
  title,
  imageSrc,
  ringColor = DEFAULT_RING_COLOR,
}) {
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
  const label = title ?? course?.title ?? "";

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-label={`Загрузка курса ${label}`}
      data-testid="course-loading-overlay"
      data-lenis-prevent
      className="course-loading-overlay fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-white"
    >
      <div className="course-loading-emblem relative flex h-[min(52vw,260px)] w-[min(52vw,260px)] items-center justify-center">
        <span
          aria-hidden="true"
          className="course-loading-ring absolute inset-[-18px] rounded-full border-4"
          style={{
            borderColor: `color-mix(in srgb, ${ringColor} 15%, transparent)`,
            borderTopColor: ringColor,
          }}
        />
        {imageSrc ? (
          <img src={imageSrc} alt="" className="h-full w-full object-contain" draggable={false} />
        ) : (
          <CourseEmblem courseId={courseId} className="h-full w-full" />
        )}
      </div>
      <p className="course-loading-text text-lg font-medium text-black">
        {label}
      </p>
    </div>,
    document.body,
  );
}
