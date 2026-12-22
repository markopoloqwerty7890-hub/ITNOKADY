"use client";

import Link from "next/link";
import KidsHeroLogo3D from "@/components/KidsHeroLogo3D";
import { RobotAnchorProvider } from "@/components/Robot/RobotAnchorProvider";
import RobotAnchor from "@/components/Robot/RobotAnchor";
import CourseLoadingOverlay from "@/components/Courses/CourseLoadingOverlay";
import TiltCard from "@/components/TiltCard/TiltCard";
import { KIDS_COURSES } from "@/constants/kids-courses";
import { useContactForm } from "@/hooks/useContactForm";
import { useCourseOpener } from "@/hooks/useCourseOpener";

const KIDS_LOADING_RING = "#0897b9";
const getKidsCourseHref = (courseId) => `/kids/courses/${courseId}`;

function findKidsCourse(value) {
  return KIDS_COURSES.find((course) => course.id === value || course.title === value) ?? null;
}

function getKidsCourseFormValues(course) {
  return {
    name: "",
    phone: "",
    course: course?.title ?? "",
    courseId: course?.id ?? "",
    coursePrice: course?.price ?? "",
    monthlyPayment: course?.monthlyPayment ?? "",
    duration: course?.duration ?? "",
  };
}

function canOpenKidsCourse(courseId) {
  return KIDS_COURSES.some((course) => course.id === courseId);
}

const ORBIT_ORDER = [
  "minecraft",
  "unity",
  "blender",
  "cs50",
  "robotics",
  "python",
  "roblox",
];

function KidsCourseCard({ course, onOpen, isLoading }) {
  return (
    <TiltCard
      as="button"
      maxTilt={12}
      lift={-4}
      type="button"
      onClick={() => onOpen(course.id)}
      disabled={isLoading}
      className="kids-mobile-course-card"
    >
      <img src={course.image} alt="" />
      <strong>{course.title}</strong>
      <span>{course.description}</span>
      <span className="kids-card-more">
        Подробнее{" "}
        <img src="/images/kids/figma-assets/arrow-forward-blue.svg" alt="" />
      </span>
    </TiltCard>
  );
}

function CourseOrbit() {
  const { openCourse, loadingCourseId, isLoading } = useCourseOpener({
    getHref: getKidsCourseHref,
    canOpen: canOpenKidsCourse,
  });
  const loadingCourse = KIDS_COURSES.find((course) => course.id === loadingCourseId) ?? null;
  return (
    <section className="kids-section container-page" id="kids-courses">
      <h2 className="kids-section-title">Наши курсы</h2>
      <div className="kids-orbit" aria-label="Курсы для детей">
        {/* На компьютере робот перемещается между отмеченными позициями. */}
        <RobotAnchor
          id="kids-orbit"
          pose="orbit"
          color="blue"
          mode="local"
          enterSide="right"
          className="kids-orbit-robot"
        />
        <div className="kids-orbit-ring">
          {ORBIT_ORDER.map((id, index) => {
            const course = KIDS_COURSES.find((item) => item.id === id);
            const angle = (index * (360 / ORBIT_ORDER.length) * Math.PI) / 180;
            return (
              <button
                key={course.id}
                type="button"
                className="kids-course-icon"
                aria-label={`Подробнее о курсе ${course.title}`}
                onClick={() => openCourse(course.id)}
                disabled={isLoading}
                style={{
                  left: `${50 + 43 * Math.sin(angle)}%`,
                  top: `${50 - 43 * Math.cos(angle)}%`,
                }}
              >
                <img src={course.image} alt="" />
              </button>
            );
          })}
        </div>
      </div>
      <div
        className="kids-course-mobile-grid"
        aria-label="Популярные курсы для детей"
      >
        {KIDS_COURSES.map((course) => (
          <KidsCourseCard key={course.id} course={course} onOpen={openCourse} isLoading={isLoading} />
        ))}
      </div>
      <p className="kids-orbit-hint">
        Нажмите на иконку, чтобы узнать о курсе и посмотреть стоимость
      </p>
      <CourseLoadingOverlay
        courseId={loadingCourseId}
        title={loadingCourse?.title}
        imageSrc={loadingCourse?.image}
        ringColor={KIDS_LOADING_RING}
      />
    </section>
  );
}

export function KidsEnrollment({ initialCourse = "" }) {
  const initialCourseData = findKidsCourse(initialCourse);
  const { values, updateField, handleSubmit, status, errorMessage, phoneError } = useContactForm(
    getKidsCourseFormValues(initialCourseData),
  );
  const selectedCourse = findKidsCourse(values.courseId);
  const handleCourseChange = (event) => {
    const course = findKidsCourse(event.target.value);
    updateField("course", course?.title ?? "");
    updateField("courseId", course?.id ?? "");
    updateField("coursePrice", course?.price ?? "");
    updateField("monthlyPayment", course?.monthlyPayment ?? "");
    updateField("duration", course?.duration ?? "");
  };
  return (
    <section className="kids-enroll container-page" id="kids-enroll">
      <div className="kids-enroll-heading">
        <p>ЗАПИСАТЬСЯ НА КУРС</p>
        <h2>Оставить заявку</h2>
      </div>
      <div className="kids-enroll-grid">
        <RobotAnchor
          id="kids-form"
          pose="neutral"
          color="blue"
          mode="local"
          className="kids-form-robot"
        />
        <form onSubmit={handleSubmit} className="kids-form">
          <input
            name="name"
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Ваше имя"
            aria-label="Ваше имя"
            required
          />
          <input
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="Телефон"
            aria-label="Телефон"
            required
          />
          <select
            name="courseId"
            value={values.courseId}
            onChange={handleCourseChange}
            aria-label="Выберите курс"
            required
          >
            <option value="" disabled>
              Выберите курс
            </option>
            {KIDS_COURSES.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          {selectedCourse && (
            <p className="kids-form-course-summary">
              {selectedCourse.title}: {selectedCourse.price.toLocaleString("ru-RU")} ТМТ, {selectedCourse.monthlyPayment.toLocaleString("ru-RU")} ТМТ в месяц.
            </p>
          )}
          {phoneError && <p className="kids-form-error" role="alert">{phoneError}</p>}
          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Отправляем…" : "Отправить заявку"}
          </button>
          <p aria-live="polite">
            {status === "success"
              ? "Заявка отправлена! Мы скоро свяжемся с вами."
              : status === "error"
                ? errorMessage || "Не удалось отправить заявку. Попробуйте ещё раз."
                : "Мы свяжемся с вами в ближайшее время!"}
          </p>
        </form>
      </div>
    </section>
  );
}

export default function Kids() {
  return (
    <RobotAnchorProvider moveRatio={0.48} moveScrollPx={900}>
      <main className="kids-page">
        <section
          id="kids-hero"
          className="mx-auto grid w-full max-w-[80rem] grid-cols-[minmax(0,1fr)] items-start gap-6 px-6 pt-6 pb-[17px] sm:px-8 md:min-h-[645px] md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:items-center md:gap-x-10 md:gap-y-4 md:py-12 lg:px-16"
        >
          <div className="order-1 min-w-0 md:order-none md:col-span-2">
            <Link href="/#courses" className="kids-back-button">
              ← Все направления
            </Link>
          </div>
          <div className="order-3 min-w-0 md:order-none md:max-w-[540px]">
            <p className="mb-3 max-w-[22rem] text-[13px] leading-[1.35] font-medium tracking-[0.02em] text-brand-ink uppercase sm:max-w-[32rem] sm:text-base md:mb-5 md:max-w-[540px] md:text-[18px] md:leading-[1.3]">
              Международная школа программирования и дизайна для детей
            </p>
            <h1 className="mb-4 max-w-[17rem] text-[32px] leading-[1.08] font-extrabold text-kids-blue sm:max-w-none md:mb-[30px] md:text-[clamp(36px,3.34vw,48px)]">
              КУРСЫ ДЛЯ ДЕТЕЙ <br className="hidden md:block" />
              ОТ 6 ДО 15 ЛЕТ
            </h1>
            <p className="mb-8 max-w-[20rem] text-sm leading-[1.35] sm:max-w-[32rem] sm:text-base md:mb-10 md:max-w-[540px] md:text-xl md:leading-[1.15] lg:mb-[77px]">
              IT NOKADY — это образовательная академия, где каждый может
              получить современные знания и начать карьеру в сфере IT.
            </p>
            <Link
              className="inline-flex h-14 w-fit max-w-full items-center justify-center gap-2.5 rounded-[10px] bg-kids-blue px-6 text-base font-medium whitespace-nowrap text-white shadow-[0_15px_8px_#0003] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#087e96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kids-blue sm:h-16 sm:gap-3 sm:px-7 sm:text-lg md:h-[72px] md:text-xl lg:h-[91px] lg:w-[305px] lg:px-4 lg:text-[22px]"
              href="/kids/enroll"
            >
              Записаться на курс
              <img
                className="size-5 shrink-0 object-contain sm:size-6 md:size-7 lg:size-[35px]"
                src="/images/kids/figma-assets/arrow-forward.svg"
                alt=""
              />
            </Link>
          </div>
          <div className="order-2 w-full min-w-0 md:order-none md:justify-self-end">
            <KidsHeroLogo3D />
          </div>
        </section>
        <CourseOrbit />
        <KidsEnrollment />
      </main>
    </RobotAnchorProvider>
  );
}

export function KidsEnrollPage({ initialCourse = "" }) {
  return (
    <RobotAnchorProvider moveRatio={0.48} moveScrollPx={900}>
      <main className="kids-page">
        <KidsEnrollment initialCourse={initialCourse} />
      </main>
    </RobotAnchorProvider>
  );
}
