"use client";

import Link from "next/link";
import { useState } from "react";
import Robot from "@/components/Robot/Robot";
import { KIDS_COURSES, KIDS_COURSE_PRICE, KIDS_PRICE_ITEMS } from "@/constants/kids-courses";

export default function KidsCourse({ courseId }) {
  const course = KIDS_COURSES.find((item) => item.id === courseId);
  const [mode, setMode] = useState("package");
  const [selected, setSelected] = useState(KIDS_PRICE_ITEMS);
  if (!course) return <main className="kids-detail kids-page"><h1>Курс не найден</h1><Link href="/kids">Вернуться к курсам для детей</Link></main>;
  const total = mode === "package" ? KIDS_COURSE_PRICE : `${selected.length * 1200} тмт.`;
  return <main className="kids-detail kids-page">
    <div className="kids-detail-back"><Link href="/kids">← Все курсы для детей</Link></div>
    <section className="kids-detail-card">
      <div className="kids-detail-copy">
        <p className="kids-eyebrow">КУРС ДЛЯ ДЕТЕЙ · {course.age}</p>
        <h1>{course.title}</h1>
        <div className="kids-detail-course-art">
          <img className="kids-detail-course-image" src={course.image} alt="" />
          <div className="kids-detail-course-art-copy">
            <p className="kids-eyebrow">КУРС ДЛЯ ДЕТЕЙ · {course.age}</p>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
          </div>
        </div>
        <p className="kids-detail-desktop-description">{course.description}</p>
        <Link href={`/kids/enroll?course=${encodeURIComponent(course.title)}`} className="kids-primary-button">Записаться на курс <img className="kids-button-arrow" src="/images/kids/figma-assets/arrow-forward.svg" alt="" /></Link>
      </div>
      <div className="kids-pricing">
        <div className="kids-pricing-robot"><Robot className="h-full w-full" variant="kids" /></div>
        <div className="kids-pricing-tabs" role="tablist" aria-label="Вариант обучения">
          <button type="button" role="tab" aria-selected={mode === "package"} onClick={() => setMode("package")}>Полный пакет</button>
          <button type="button" role="tab" aria-selected={mode === "select"} onClick={() => setMode("select")}>Подобрать курсы</button>
        </div>
        <div className="kids-price-rows">
          {KIDS_PRICE_ITEMS.map((topic) => <label key={topic} className="kids-price-row">
            {mode === "select" ? <input type="checkbox" checked={selected.includes(topic)} onChange={() => setSelected((list) => list.includes(topic) ? list.filter((value) => value !== topic) : [...list, topic])} /> : <span className="kids-price-check" aria-hidden="true"><img src="/images/kids/figma-assets/course-check.svg" alt="" /></span>}
            <span>{topic}</span><strong>{mode === "package" ? KIDS_COURSE_PRICE : "1200 тмт."}</strong>
          </label>)}
          <div className="kids-price-total"><strong>Общая сумма</strong><strong>{total}</strong></div>
        </div>
      </div>
    </section>
  </main>;
}
