"use client";

import SectionTitle from "../../components/SectionTitle/SectionTitle";
import RobotAnchor from "../../components/Robot/RobotAnchor";
import AnimatedSection from "../../components/AnimatedSection/AnimatedSection";
import { ORBIT_COURSES } from "../../constants/courses";
import { COURSES_CATALOG } from "../../constants/coursesCatalog";
import { getAssetSrc } from "../../lib/asset-src";
import CourseLoadingOverlay from "../../components/Courses/CourseLoadingOverlay";
import TiltCard from "../../components/TiltCard/TiltCard";
import { useCourseOpener } from "../../hooks/useCourseOpener";
import arrowForwardRed from "../../assets/courses/arrow-forward-red.svg";

const ORBIT_RADIUS_PERCENT = 43;
const POSITION_PRECISION = 4;
const DEFAULT_TITLE = "Наши курсы";
const CATALOG_SLUG_BY_ORBIT_ID = {
  java: "java",
  python: "python",
  cpp: "cpp",
  csharp: "csharp",
  js: "javascript",
  design: "design",
  gamedev: "gamedev",
  office: "office",
  ai: "ai",
  usergear: "usergear",
  devops: "devops",
  code: "frontend",
  "data-science": "data-science",
};
const FALLBACK_DESCRIPTIONS = {
  office: "Документы, таблицы и презентации — уверенная работа на компьютере",
  usergear: "Программа обучения под ваши цели и удобный темп",
  devops: "Linux, автоматизация и надёжное развёртывание IT-систем",
  "data-science": "Сбор, обработка и анализ данных с применением Data Science и Machine Learning",
};

function roundPercent(value) {
  return Number(value.toFixed(POSITION_PRECISION));
}

function polarToPercent(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${roundPercent(50 + radius * Math.sin(rad))}%`,
    top: `${roundPercent(50 - radius * Math.cos(rad))}%`,
  };
}

function buildMobileCourse(course) {
  const catalog = COURSES_CATALOG.find((item) => item.slug === CATALOG_SLUG_BY_ORBIT_ID[course.id]);
  return {
    id: course.id,
    icon: course.icon,
    title: catalog?.title ?? course.label,
    description: catalog?.shortDescription ?? FALLBACK_DESCRIPTIONS[course.id] ?? course.label,
  };
}

const MOBILE_COURSES = ORBIT_COURSES.map(buildMobileCourse);

function MobileCourseCard({ course, onOpen, isLoading }) {
  return (
    <TiltCard
      as="button"
      maxTilt={12}
      lift={-4}
      type="button"
      onClick={() => onOpen(course.id)}
      disabled={isLoading}
      data-course-id={course.id}
      className="flex h-[187px] w-full min-w-0 cursor-pointer flex-col items-start gap-2 overflow-hidden rounded-[10px] border border-[#d5c6bd] bg-[#feeee3] p-6 text-left font-[inherit] text-[#171717] shadow-[0_10px_12px_rgba(0,0,0,0.2)] disabled:cursor-wait disabled:opacity-70 last:odd:col-span-2 last:odd:w-[calc((100%-16px)/2)] last:odd:justify-self-center"
    >
      <img src={getAssetSrc(course.icon)} alt="" className="h-10 w-10 object-contain" />
      <strong className="w-full text-sm leading-[1.15]">{course.title}</strong>
      <span className="line-clamp-2 w-full text-[10px] leading-[1.2] text-[#757575]">{course.description}</span>
      <span className="mt-auto flex items-center gap-1.5 text-sm font-medium text-[#D30B22]">
        Подробнее
        <img src={getAssetSrc(arrowForwardRed)} alt="" width={15} height={15} className="h-[15px] w-[15px] object-contain" />
      </span>
    </TiltCard>
  );
}

export default function CoursesOrbit({ title = DEFAULT_TITLE }) {
  const { openCourse, loadingCourseId, isLoading } = useCourseOpener();
  return (
    <section id="courses" className="container-page px-6 py-10 sm:px-8 sm:py-20 lg:px-16">
      <SectionTitle
        title={title}
        align="center"
        className="mx-auto mb-0 md:mb-10"
        titleClassName="text-[20px] font-bold leading-tight text-brand-ink md:text-4xl md:font-extrabold"
      />
      <div className="mt-[52px] grid grid-cols-2 gap-x-4 gap-y-8 md:hidden" aria-label={title}>
        {MOBILE_COURSES.map((course) => (
          <MobileCourseCard key={course.id} course={course} onOpen={openCourse} isLoading={isLoading} />
        ))}
      </div>
      <AnimatedSection className="mx-auto hidden w-full max-w-[680px] md:block" y={24} duration={0.9}>
        <div className="relative aspect-square w-full">
          <RobotAnchor
            id="courses"
            pose="orbit"
            mode="local"
            className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2"
          />
          <div className="orbit-ring absolute inset-0">
            {ORBIT_COURSES.map(({ id, label, icon }, index) => {
              const angle = (index * 360) / ORBIT_COURSES.length;
              const position = polarToPercent(angle, ORBIT_RADIUS_PERCENT);
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => openCourse(id)}
                  disabled={isLoading}
                  data-course-id={id}
                  className="group absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white text-brand-red shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:scale-110 sm:h-[4.5rem] sm:w-[4.5rem]"
                  style={position}
                >
                  <span className="orbit-counter-spin">
                    <img src={getAssetSrc(icon)} alt="" className="h-8 w-8 object-contain sm:h-9 sm:w-9" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </AnimatedSection>
      <CourseLoadingOverlay courseId={loadingCourseId} />
      <p className="mt-8 hidden text-center text-sm text-brand-muted md:block">
        Нажмите на иконку для подробностей
      </p>
    </section>
  );
}
