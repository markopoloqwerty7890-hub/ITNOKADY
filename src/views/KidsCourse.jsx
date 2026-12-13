"use client";

import Link from "next/link";
import CourseDetails from "@/components/Courses/CourseDetails";
import { KIDS_COURSES, KIDS_PRICE_ITEMS } from "@/constants/kids-courses";

const KIDS_ITEM_PRICE = 1200;

function buildKidsDirection(course) {
  return {
    id: `kids-${course.id}`,
    title: course.title,
    description: course.description,
    courses: KIDS_PRICE_ITEMS.map((title, index) => ({
      id: `kids-${course.id}-${index}`,
      title,
      description: "",
      price: KIDS_ITEM_PRICE,
    })),
  };
}

export default function KidsCourse({ courseId }) {
  const course = KIDS_COURSES.find((item) => item.id === courseId);
  if (!course) return <main className="kids-detail kids-page"><h1>Курс не найден</h1><Link href="/kids">Вернуться к курсам для детей</Link></main>;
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
        <CourseDetails
          key={course.id}
          direction={buildKidsDirection(course)}
          accent="blue"
          selection="local"
          robotColor="blue"
          robotClassName="kids-pricing-robot"
          showCart={false}
          showIntro={false}
        />
      </div>
    </section>
  </main>;
}
