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
        <Robot className="kids-mobile-orbit-robot" variant="kids" />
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
    <RobotAnchorProvider
      moveRatio={0.48}
      moveScrollPx={900}
      robotVariant="kids"
    >
      <main className="kids-page">
        <section className="kids-hero container-page" id="kids-hero">
          <div className="kids-hero-copy">
            <p className="kids-eyebrow">МЕЖДУНАРОДНАЯ IT-АКАДЕМИЯ</p>
            <h1>
              КУРСЫ ДЛЯ ДЕТЕЙ
              <br className="kids-desktop-break" />
              ОТ 6 ДО 15 ЛЕТ
            </h1>
            <p className="kids-hero-text">
              IT NOKADY — это образовательная академия, где каждый может
              получить современные знания и начать карьеру в сфере IT.
            </p>
            <Link className="kids-primary-button" href="/kids/enroll">
              Записаться на курс{" "}
              <img
                className="kids-button-arrow"
                src="/images/kids/figma-assets/arrow-forward.svg"
                alt=""
              />
            </Link>
          </div>
          <RobotAnchor
            id="kids-hero-robot"
            pose="neutral"
            className="kids-hero-robot"
          />
        </section>
        <CourseOrbit />
        <KidsEnrollment />
      </main>
    </RobotAnchorProvider>
  );
}

export function KidsEnrollPage({ initialCourse = "" }) {
  return (
    <RobotAnchorProvider
      moveRatio={0.48}
      moveScrollPx={900}
      robotVariant="kids"
    >
      <main className="kids-page">
        <KidsEnrollment initialCourse={initialCourse} />
      </main>
    </RobotAnchorProvider>
  );
}
