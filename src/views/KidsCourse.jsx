"use client";

import Link from "next/link";
import { useState } from "react";
import Robot from "@/components/Robot/Robot";
import AnimatedPrice from "@/components/AnimatedPrice/AnimatedPrice";
import { KIDS_COURSES, KIDS_COURSE_PRICE, KIDS_PRICE_ITEMS } from "@/constants/kids-courses";
import { useSlidingTabIndicator } from "@/hooks/useSlidingTabIndicator";

const PACKAGE_PRICE_AMOUNT =
  Number.parseFloat(
    String(KIDS_COURSE_PRICE).replace(/\s+/g, "").replace(",", "."),
  ) || 4800;
const formatKidsAmount = (val) => String(val);

export default function KidsCourse({ courseId }) {
  const course = KIDS_COURSES.find((item) => item.id === courseId);
  const [mode, setMode] = useState("package");
  const [selected, setSelected] = useState(KIDS_PRICE_ITEMS);
  const { listRef, indicatorRef, registerTab } = useSlidingTabIndicator(mode);
  if (!course) return <main className="kids-detail kids-page"><h1>Курс не найден</h1><Link href="/kids">Вернуться к курсам для детей</Link></main>;
  const totalAmount = mode === "package" ? PACKAGE_PRICE_AMOUNT : selected.length * 1200;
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
        <div ref={listRef} className="kids-pricing-tabs" role="tablist" aria-label="Вариант обучения">
          <span ref={indicatorRef} aria-hidden="true" className="sliding-tab-indicator kids-pricing-tabs-indicator" />
          <button ref={registerTab("package")} type="button" role="tab" aria-selected={mode === "package"} onClick={() => setMode("package")}>Полный пакет</button>
          <button ref={registerTab("select")} type="button" role="tab" aria-selected={mode === "select"} onClick={() => setMode("select")}>Подобрать курсы</button>
        </div>
        <div className="kids-price-rows">
          {KIDS_PRICE_ITEMS.map((topic) => <label key={topic} className="kids-price-row">
            {mode === "select" ? <input type="checkbox" checked={selected.includes(topic)} onChange={() => { const next = selected.includes(topic) ? selected.filter((value) => value !== topic) : [...selected, topic]; setSelected(next); if (next.length === KIDS_PRICE_ITEMS.length) setMode("package"); }} /> : <span className="kids-price-check" aria-hidden="true"><img src="/images/kids/figma-assets/course-check.svg" alt="" /></span>}
            <span>{topic}</span><strong>{mode === "package" ? KIDS_COURSE_PRICE : "1200 тмт."}</strong>
          </label>)}
          <div className="kids-price-total"><strong>Общая сумма</strong><strong><AnimatedPrice value={totalAmount} format={formatKidsAmount} suffix=" тмт." /></strong></div>
        </div>
      </div>
    </section>
  </main>;
}
