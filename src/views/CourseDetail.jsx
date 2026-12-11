"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import RobotAnchor from "../components/Robot/RobotAnchor";
import arrowForwardWhite from "../assets/courses/arrow-forward-white.svg";
import checkCircleRed from "../assets/courses/check-circle-red.svg";
import { formatPriceTmt } from "../constants/coursesCatalog";
import { getAssetSrc } from "../lib/asset-src";

export default function CourseDetail({ course }) {
  const [mode, setMode] = useState("package");
  const [selectedIds, setSelectedIds] = useState(() =>
    course.modules.map((mod) => mod.id)
  );

  const activeIds = useMemo(() => {
    if (mode === "package") {
      return new Set(course.modules.map((mod) => mod.id));
    }
    return new Set(selectedIds);
  }, [mode, selectedIds, course.modules]);

  const totalPrice = useMemo(() => {
    return course.modules.reduce((sum, mod) => {
      return activeIds.has(mod.id) ? sum + mod.price : sum;
    }, 0);
  }, [course.modules, activeIds]);

  const handleSelectMode = (nextMode) => {
    setMode(nextMode);
    if (nextMode === "package") {
      setSelectedIds(course.modules.map((mod) => mod.id));
    }
  };

  const handleToggleModule = (moduleId) => {
    if (mode === "package") {
      setMode("custom");
      setSelectedIds(
        course.modules
          .map((mod) => mod.id)
          .filter((id) => id !== moduleId)
      );
      return;
    }

    setSelectedIds((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-20 sm:px-8 lg:px-12 xl:px-[80px] xl:pt-[63px] xl:pb-[90px]">
        <div className="mb-6 lg:mb-0">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-[16px] font-medium text-[#757575] transition-colors hover:text-[#d30b22]"
          >
            <span aria-hidden="true">←</span>
            <span>Все курсы</span>
          </Link>
        </div>

        <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:gap-10 xl:gap-[80px]">
          <div className="w-full lg:max-w-[360px] lg:pt-[90px]">
            <h1 className="text-[32px] font-medium leading-tight text-black sm:text-[36px] xl:text-[40px]">
              {course.title}
            </h1>

            <p className="mt-6 text-[17px] font-medium leading-[1.35] text-black sm:text-[18px] xl:mt-[60px] xl:max-w-[330px] xl:text-[20px]">
              {course.detailDescription}
            </p>

            <div className="mt-8 xl:mt-[42px]">
              <Link
                href="/enroll"
                className="inline-flex h-[72px] w-full items-center justify-center gap-[15px] rounded-[10px] bg-[#d30b22] px-[30px] py-[25px] text-[20px] font-medium text-white shadow-[0px_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#b5091d] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] sm:w-[305px] xl:h-[91px] xl:text-[24px]"
              >
                <span>Записаться на курс</span>
                <img
                  src={getAssetSrc(arrowForwardWhite)}
                  alt=""
                  width={35}
                  height={35}
                  className="h-[26px] w-[26px] shrink-0 xl:h-[35px] xl:w-[35px]"
                />
              </Link>
            </div>
          </div>

          <div className="w-full lg:max-w-[698px] lg:flex-1">
            <div className="flex justify-center">
              <RobotAnchor
                id="course-detail"
                pose="neutral"
                exitSide="left"
                className="h-[120px] w-[109px] sm:h-[156px] sm:w-[142px] xl:h-[198px] xl:w-[180px]"
              />
            </div>

            <div className="mt-4 overflow-hidden rounded-[32px] border border-[#d30b22] bg-white xl:mt-[22px]">
              <div
                className="grid grid-cols-2"
                role="tablist"
                aria-label="Режим выбора программы курса"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "package"}
                  onClick={() => handleSelectMode("package")}
                  className={`flex h-[60px] cursor-pointer items-center justify-center rounded-[30px] px-4 text-[16px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] sm:h-[68px] sm:text-[18px] xl:h-[74px] xl:text-[20px] ${
                    mode === "package"
                      ? "bg-[#d30b22] text-white"
                      : "border border-[#d30b22] bg-white text-[#d30b22] hover:bg-[#d30b22]/5"
                  }`}
                >
                  Полный пакет
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "custom"}
                  onClick={() => handleSelectMode("custom")}
                  className={`flex h-[60px] cursor-pointer items-center justify-center rounded-[30px] px-4 text-[16px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d30b22] sm:h-[68px] sm:text-[18px] xl:h-[74px] xl:text-[20px] ${
                    mode === "custom"
                      ? "bg-[#d30b22] text-white"
                      : "border border-[#d30b22] bg-white text-[#d30b22] hover:bg-[#d30b22]/5"
                  }`}
                >
                  Подобрать курсы
                </button>
              </div>

              <div className="divide-y divide-[#757575]/35">
                {course.modules.map((mod) => {
                  const isChecked = activeIds.has(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => handleToggleModule(mod.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-[18px] text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#d30b22] sm:px-[18px] xl:py-[20px]"
                    >
                      <span className="min-w-0 flex-1 text-[16px] font-medium leading-snug text-black sm:text-[18px] xl:text-[20px]">
                        {mod.title}
                      </span>

                      <span className="w-[96px] shrink-0 text-[16px] font-medium whitespace-nowrap text-black sm:w-[116px] sm:text-[18px] xl:text-[20px]">
                        {formatPriceTmt(mod.price)}
                      </span>

                      <span className="flex size-[25px] shrink-0 items-center justify-center">
                        {isChecked ? (
                          <img
                            src={getAssetSrc(checkCircleRed)}
                            alt=""
                            width={25}
                            height={25}
                            className="size-[25px]"
                          />
                        ) : (
                          <span className="block size-[25px] rounded-full border border-[#d30b22] bg-white" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#cfcfcf] px-4 py-[18px] text-[#d30b22] sm:px-[18px] xl:py-[20px]">
                <span className="min-w-0 flex-1 text-[17px] font-medium sm:text-[19px] xl:text-[20px]">
                  Общая сумма
                </span>

                <span className="w-[96px] shrink-0 text-[17px] font-medium whitespace-nowrap sm:w-[116px] sm:text-[19px] xl:text-[20px]">
                  {formatPriceTmt(totalPrice)}
                </span>

                <span className="size-[25px] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
