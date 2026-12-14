"use client";

import Link from "next/link";
import Robot from "@/components/Robot/Robot";
import { KIDS_COURSES } from "@/constants/kids-courses";
import { formatMoney } from "@/lib/coursePricing";

export default function KidsCourse({ courseId }) {
  const course = KIDS_COURSES.find((item) => item.id === courseId);
  if (!course) {
    return (
      <main className="kids-detail kids-page">
        <h1>Курс не найден</h1>
        <Link href="/kids">Вернуться к курсам для детей</Link>
      </main>
    );
  }

  return (
    <main className="kids-detail kids-page">
      <div className="kids-detail-back">
        <Link href="/kids">← Все курсы для детей</Link>
      </div>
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
          <Link href={`/kids/enroll?course=${encodeURIComponent(course.id)}`} className="kids-primary-button">
            Записаться на курс
            <img className="kids-button-arrow" src="/images/kids/figma-assets/arrow-forward.svg" alt="" />
          </Link>
        </div>
        <div className="kids-pricing" data-testid="kids-fixed-course-pricing">
          <Robot color="blue" className="kids-pricing-robot" />
          <div className="kids-price-rows">
            <div className="kids-price-total">
              <span>Полная стоимость</span>
              <strong>{formatMoney(course.price)} ТМТ</strong>
            </div>
            <div className="kids-price-row">
              <span>Оплата в месяц</span>
              <strong>{formatMoney(course.monthlyPayment)} ТМТ</strong>
            </div>
            <div className="kids-price-row">
              <span>Продолжительность</span>
              <strong>{course.duration}</strong>
            </div>
            <p className="kids-fixed-price-note">Фиксированная стоимость курса. Скидки не применяются.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
