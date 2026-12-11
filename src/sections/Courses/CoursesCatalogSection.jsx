"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import RobotAnchor from "../../components/Robot/RobotAnchor";
import {
  COURSE_CATEGORIES,
  COURSES_CATALOG,
} from "../../constants/coursesCatalog";
import searchIcon from "../../assets/courses/search.svg";
import scheduleIcon from "../../assets/courses/schedule.svg";
import shieldIcon from "../../assets/courses/shield.svg";
import computerIcon from "../../assets/courses/computer.svg";
import arrowForwardRed from "../../assets/courses/arrow-forward-red.svg";
import arrowForwardWhite from "../../assets/courses/arrow-forward-white.svg";
import { getAssetSrc } from "../../lib/asset-src";

function CourseCard({ course }) {
  return (
    <article className="flex flex-col justify-between gap-[25px] rounded-[20px] border border-black/10 bg-white px-[10px] py-[15px] shadow-[0px_15px_15px_0px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-center gap-[19px]">
        <div className="flex size-[88px] shrink-0 items-center justify-center rounded-[10px] border border-[#d30b22] p-[15px]">
          <img
            src={getAssetSrc(course.icon)}
            alt={course.title}
            width={50}
            height={50}
            className="h-[50px] w-[50px] object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-[22px] font-medium leading-tight text-black xl:text-[24px]">
            {course.title}
          </h2>
          <p className="mt-[10px] text-[16px] font-normal leading-[1.2] text-black xl:text-[20px]">
            {course.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[10px]">
        <div className="flex w-full max-w-[187px] items-center gap-[15px] rounded-[5px] bg-black/5 p-[10px]">
          <img
            src={getAssetSrc(scheduleIcon)}
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 shrink-0"
          />
          <span className="whitespace-nowrap text-[17px] font-normal text-black xl:text-[20px]">
            {course.duration}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-[20px]">
          <div className="flex items-center gap-[12px] rounded-[5px] bg-black/5 p-[10px] sm:gap-[15px]">
            <img
              src={getAssetSrc(shieldIcon)}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 shrink-0"
            />
            <span className="truncate text-[16px] font-normal text-black xl:text-[20px]">
              Сертификат
            </span>
          </div>

          <div className="flex items-center gap-[12px] rounded-[5px] bg-black/5 p-[10px] sm:gap-[15px]">
            <img
              src={getAssetSrc(computerIcon)}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 shrink-0"
            />
            <span className="truncate text-[16px] font-normal text-black xl:text-[20px]">
              Практика
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-[20px]">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex h-[37px] items-center justify-between rounded-[5px] border border-[#d30b22] px-[10px] text-[16px] font-medium text-[#d30b22] transition-all duration-200 hover:bg-[#d30b22]/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22]"
        >
          <span>Подробнее</span>
          <img
            src={getAssetSrc(arrowForwardRed)}
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
          />
        </Link>

        <Link
          href="/enroll"
          className="inline-flex h-[37px]   items-center justify-between gap-[5px] rounded-[5px] bg-[#d30b22] px-[10px] text-[16px] font-medium text-white transition-all duration-200 hover:bg-[#b5091d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22]"
        >
          <span className="whitespace-nowrap truncate ">Записаться на курс</span>
          <img
            src={getAssetSrc(arrowForwardWhite)}
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
          />
        </Link>
      </div>
    </article>
  );
}

export default function CoursesCatalogSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COURSES_CATALOG.filter((course) => {
      const matchesCategory =
        activeCategory === "all" || course.categories.includes(activeCategory);
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        course.title.toLowerCase().includes(query) ||
        course.shortDescription.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="courses-catalog" className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-14 sm:px-8 lg:px-12 xl:px-[80px] xl:pt-[33px] xl:pb-[46px]">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
           <label className="flex h-[40px] w-full items-center justify-between gap-3 rounded-[5px] border border-black/25 bg-white px-[10px] transition-colors focus-within:border-[#d30b22] xl:w-[413px] xl:shrink-0">
            <span className="sr-only">Поиск курса</span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Найти курс..."
              className="w-full bg-transparent text-[16px] font-normal text-black placeholder:text-black/50 focus:outline-none xl:text-[20px]"
            />
            <img
              src={getAssetSrc(searchIcon)}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
          </label>
          <div
            className="flex flex-wrap items-center gap-3 xl:gap-[20px]"
            role="tablist"
            aria-label="Фильтр курсов по категориям"
          >
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex h-[40px] cursor-pointer items-center justify-center rounded-[5px] border border-[#d30b22] px-[14px] text-[16px] font-normal whitespace-nowrap transition-[box-shadow,transform,background-color,color,border-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] xl:text-[20px] ${
                    isActive
                      ? "-translate-y-[1.5px] scale-[1.02] bg-[#d30b22] text-white shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)]"
                      : "translate-y-0 scale-100 bg-white text-black shadow-[0px_15px_7.5px_rgba(0,0,0,0)] hover:bg-[#d30b22]/5"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

         
        </div>

        {filteredCourses.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:mt-[95px] xl:grid-cols-3 xl:gap-[20px]">
            {filteredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-[20px] border border-black/10 bg-black/[0.02] px-6 py-14 text-center xl:mt-[95px]">
            <p className="text-[20px] font-medium text-black">
              По вашему запросу курсы не найдены
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 cursor-pointer rounded-[5px] border border-[#d30b22] px-5 py-2 text-[16px] font-medium text-[#d30b22] transition-colors hover:bg-[#d30b22] hover:text-white"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        <div className="mt-12 flex justify-center xl:mt-[64px]">
          <RobotAnchor
            id="courses-catalog"
            pose="neutral"
            exitSide="right"
            className="h-[116px] w-[105px] sm:h-[145px] sm:w-[132px] xl:h-[182px] xl:w-[165px]"
          />
        </div>
      </div>
    </section>
  );
}
