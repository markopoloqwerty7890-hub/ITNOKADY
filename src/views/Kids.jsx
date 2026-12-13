"use client";

import Link from "next/link";
import { RobotAnchorProvider } from "@/components/Robot/RobotAnchorProvider";
import RobotAnchor from "@/components/Robot/RobotAnchor";
import Robot from "@/components/Robot/Robot";
import { KIDS_COURSES } from "@/constants/kids-courses";
import { useContactForm } from "@/hooks/useContactForm";

const ORBIT_ORDER = [
  "minecraft",
  "unity",
  "blender",
  "cs50",
  "robotics",
  "python",
  "roblox",
];

function KidsCourseCard({ course }) {
  return (
    <Link
      href={`/kids/courses/${course.id}`}
      className="kids-mobile-course-card"
    >
      <img src={course.image} alt="" />
      <strong>{course.title}</strong>
      <span>{course.description}</span>
      <span className="kids-card-more">
        Подробнее{" "}
        <img src="/images/kids/figma-assets/arrow-forward-blue.svg" alt="" />
      </span>
    </Link>
  );
}

function CourseOrbit() {
  return (
    <section className="kids-section container-page" id="kids-courses">
      <h2 className="kids-section-title">Наши курсы</h2>
      <div className="kids-orbit" aria-label="Курсы для детей">
        {/* На компьютере робот перемещается между отмеченными позициями; на телефоне он остаётся в центре орбиты. */}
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
              <Link
                key={course.id}
                href={`/kids/courses/${course.id}`}
                className="kids-course-icon"
                aria-label={`Подробнее о курсе ${course.title}`}
                style={{
                  left: `${50 + 43 * Math.sin(angle)}%`,
                  top: `${50 - 43 * Math.cos(angle)}%`,
                }}
              >
                <img src={course.image} alt="" />
              </Link>
            );
          })}
        </div>
      </div>
      <div
        className="kids-course-mobile-grid"
        aria-label="Популярные курсы для детей"
      >
        {KIDS_COURSES.slice(0, 2).map((course) => (
          <KidsCourseCard key={course.id} course={course} />
        ))}
        <Robot className="kids-mobile-orbit-robot" color="blue" />
        {KIDS_COURSES.slice(2, 4).map((course) => (
          <KidsCourseCard key={course.id} course={course} />
        ))}
      </div>
      <p className="kids-orbit-hint">
        Нажмите на иконку, чтобы узнать о курсе и посмотреть стоимость
      </p>
    </section>
  );
}

export function KidsEnrollment({ initialCourse = "" }) {
  const { values, updateField, handleSubmit, status } = useContactForm({
    name: "",
    phone: "",
    course: initialCourse,
  });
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
            name="course"
            value={values.course}
            onChange={(e) => updateField("course", e.target.value)}
            aria-label="Выберите курс"
            required
          >
            <option value="" disabled>
              Выберите курс
            </option>
            {KIDS_COURSES.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title}
              </option>
            ))}
          </select>
          <button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Отправляем…" : "Отправить заявку"}
          </button>
          <p aria-live="polite">
            {status === "success"
              ? "Заявка отправлена! Мы скоро свяжемся с вами."
              : status === "error"
                ? "Не удалось отправить заявку. Попробуйте ещё раз."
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
          className="mx-auto grid w-full max-w-[80rem] grid-cols-1 items-start gap-16 px-6 pt-[77px] pb-[17px] sm:px-8 md:min-h-[645px] md:grid-cols-[1fr_0.9fr] md:items-center md:gap-12 md:py-14 lg:px-16"
        >
          <div className="md:max-w-[540px] md:translate-y-11">
            <p className="mb-[7px] text-[10px] font-medium tracking-[0.02em] text-brand-ink uppercase md:mb-5 md:text-xl">
              МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ
            </p>
            <h1 className="mb-5 w-[259px] text-[32px] leading-[1.08] font-extrabold text-kids-blue md:mb-[30px] md:w-auto md:text-[clamp(36px,3.34vw,48px)]">
              КУРСЫ ДЛЯ ДЕТЕЙ <br className="hidden md:block" />
              ОТ 6 ДО 15 ЛЕТ
            </h1>
            <p className="mb-[30px] w-[216px] text-[10px] leading-[1.2] md:mb-[77px] md:w-auto md:max-w-[540px] md:text-xl md:leading-[1.15]">
              IT NOKADY — это образовательная академия, где каждый может
              получить современные знания и начать карьеру в сфере IT.
            </p>
            <Link
              className="inline-flex h-[57px] w-[167px] items-center justify-center gap-2 rounded-[10px] bg-kids-blue px-2 text-[10px] font-medium whitespace-nowrap text-white shadow-[0_15px_8px_#0003] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#087e96] md:h-[91px] md:w-[305px] md:gap-3 md:px-4 md:text-[22px]"
              href="/kids/enroll"
            >
              Записаться на курс{" "}
              <img
                className="size-[15px] shrink-0 object-contain md:size-[35px]"
                src="/images/kids/figma-assets/arrow-forward.svg"
                alt=""
              />
            </Link>
          </div>
          <div className="h-[461px] w-full bg-brand-placeholder md:justify-self-end" />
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
