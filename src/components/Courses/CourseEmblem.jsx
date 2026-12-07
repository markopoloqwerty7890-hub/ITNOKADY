"use client";

// Показывает эмблему курса: своя SVG из реестра → иконка с орбиты → буква.
// Реестр эмблем: src/assets/course-emblems/emblems.jsx
import { COURSE_EMBLEMS } from "../../assets/course-emblems/emblems";
import { ORBIT_COURSES } from "../../constants/courses";
import { getDirectionById } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";

export default function CourseEmblem({ courseId, className = "" }) {
  const custom = COURSE_EMBLEMS[courseId];
  const course = getDirectionById(courseId);
  const label = course?.title ?? "Курс";

  // 1) Эмблема — React-компонент (SVG-код, вставленный в emblems.jsx)
  if (typeof custom === "function") {
    const Emblem = custom;
    return <Emblem className={className} role="img" aria-label={label} />;
  }

  // 2) Эмблема — импортированный .svg файл, 3) иконка курса с орбиты
  const src = getAssetSrc(custom) ?? getAssetSrc(ORBIT_COURSES.find((c) => c.id === courseId)?.icon);
  if (src) {
    return <img src={src} alt={label} className={`object-contain ${className}`} draggable={false} />;
  }

  // 4) Совсем запасной вариант
  return (
    <span
      role="img"
      aria-label={label}
      className={`flex items-center justify-center rounded-3xl bg-[#D30B22] text-6xl font-bold text-white ${className}`}
    >
      {label.charAt(0)}
    </span>
  );
}
