"use client";

// Экран загрузки при переходе на /courses и страницы направлений (/courses/<id>)
// по любой ссылке (меню, футер, каталог, кнопки). Использует ту же анимацию,
// что и открытие курса с главной: CourseLoadingOverlay + COURSE_LOADING_MS.
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Logo from "../../assets/logo.png";
import { getDirectionById } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";
import { COURSE_LOADING_MS } from "../../hooks/useCourseOpener";
import CourseLoadingOverlay from "./CourseLoadingOverlay";

const COURSES_PATH = "/courses";
const COURSES_OVERLAY_ID = "courses-page";
const UNLOCK_FALLBACK_MS = 10000;

function resolveCoursesTarget(pathname) {
  if (pathname === COURSES_PATH) {
    return {
      courseId: COURSES_OVERLAY_ID,
      title: "Курсы",
      imageSrc: getAssetSrc(Logo),
    };
  }

  if (pathname.startsWith(`${COURSES_PATH}/`)) {
    const [directionId, ...rest] = pathname.slice(COURSES_PATH.length + 1).split("/");
    if (directionId && rest.length === 0 && getDirectionById(directionId)) {
      return { courseId: directionId };
    }
  }

  return null;
}

export default function CoursesRouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [loadingTarget, setLoadingTarget] = useState(null);
  const lockRef = useRef(false);
  const targetPathRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  // Целевая страница открылась — снимаем экран загрузки после отрисовки
  useEffect(() => {
    if (!lockRef.current || pathname !== targetPathRef.current) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      clearTimers();
      lockRef.current = false;
      targetPathRef.current = null;
      setLoadingTarget(null);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) {
        return;
      }

      const nextTarget = resolveCoursesTarget(url.pathname);
      if (!nextTarget) return;

      // Останавливаем событие в capture-фазе до обработчика Next.js <Link>,
      // иначе переход начнётся мгновенно и обойдёт экран загрузки.
      event.preventDefault();
      event.stopPropagation();

      if (lockRef.current) return;
      lockRef.current = true;
      targetPathRef.current = url.pathname;
      setLoadingTarget(nextTarget);

      const href = `${url.pathname}${url.search}${url.hash}`;
      router.prefetch(href);

      timersRef.current.push(
        setTimeout(() => router.push(href), COURSE_LOADING_MS),
        setTimeout(() => {
          lockRef.current = false;
          targetPathRef.current = null;
          setLoadingTarget(null);
        }, UNLOCK_FALLBACK_MS),
      );
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  return (
    <CourseLoadingOverlay
      courseId={loadingTarget?.courseId ?? null}
      title={loadingTarget?.title}
      imageSrc={loadingTarget?.imageSrc}
    />
  );
}

