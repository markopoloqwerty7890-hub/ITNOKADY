"use client";

// Страница направления: список отдельных курсов с выбором и расчётом скидки.
//   <CourseDetails direction={DIRECTIONS[1]} />
// Данные берутся из src/constants/coursesCatalog.js.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Robot from "../Robot/Robot";
import arrowIcon from "../../assets/arrow.png";
import { getAssetSrc } from "../../lib/asset-src";
import {
  CURRENCY_LABEL,
  CURRENCY_LABEL_TABLE,
  DISCOUNT_RULES,
} from "../../constants/coursesCatalog";
import { useCourseCart } from "../../hooks/useCourseCart";
import {
  calculateDirectionPricing,
  formatMoney,
} from "../../lib/coursePricing";
import CourseCartSummary from "./CourseCartSummary";
import TiltCard from "../TiltCard/TiltCard";
import AnimatedPrice from "../AnimatedPrice/AnimatedPrice";
import "./courses-system.css";

const formatPercent = (val) => String(Math.round(val));

const TAB_FULL = "full";
const TAB_CUSTOM = "custom";

const TAB_BASE =
  "flex h-full items-center justify-center rounded-[21px] px-2 text-center text-[15px] font-medium leading-tight select-none transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D30B22]/40 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-[16px]";
const TAB_ACTIVE =
  "border border-[#B30A1E] bg-[#D30B22] text-white shadow-[0_6px_14px_-4px_rgba(211,11,34,0.5),0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] hover:shadow-[0_10px_20px_-6px_rgba(211,11,34,0.55),0_3px_6px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] active:shadow-[0_2px_4px_-1px_rgba(211,11,34,0.4),inset_0_2px_4px_rgba(0,0,0,0.2)]";
const TAB_INACTIVE =
  "border border-[#D30B22]/35 bg-white text-[#D30B22] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_3px_6px_-2px_rgba(0,0,0,0.08),inset_0_-2px_0_rgba(211,11,34,0.06)] hover:border-[#D30B22]/60 hover:bg-[#FFF7F8] hover:shadow-[0_6px_12px_-4px_rgba(0,0,0,0.14),0_2px_3px_rgba(0,0,0,0.06),inset_0_-2px_0_rgba(211,11,34,0.08)] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)]";

function CheckCircle({ checked }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10.5"
        stroke={checked ? "#D30B22" : "#C9C9C9"}
        strokeWidth="1.3"
        fill={checked ? "#D30B22" : "none"}
        fillOpacity={checked ? 0.08 : 0}
      />
      {checked && (
        <path
          d="M7.5 12.4l3 3 6-6.4"
          stroke="#D30B22"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function CourseDetails({ direction }) {
  const router = useRouter();
  const cart = useCourseCart();
  const allIds = direction.courses.map((c) => c.id);

  const selectedIds = cart.getSelected(direction.id);
  const allSelected = selectedIds.length === allIds.length;
  const [tabOverride, setTabOverride] = useState(null);
  const tab =
    tabOverride ??
    (selectedIds.length > 0 && !allSelected ? TAB_CUSTOM : TAB_FULL);

  // Расчёт ТОЛЬКО этого направления: по выбору (вкладка "Подобрать") или по полному пакету
  const current = calculateDirectionPricing(direction, selectedIds);
  const pack = calculateDirectionPricing(direction, allIds);
  const view = tab === TAB_FULL ? pack : current;
  const showEmpty = tab === TAB_CUSTOM && current.selectedCount === 0;

  const toggleAll = () => {
    const nextIds = allSelected ? [] : allIds;
    cart.setDirectionCourses(direction.id, nextIds);
    setTabOverride(nextIds.length === allIds.length ? TAB_FULL : null);
  };

  const handleToggleCourse = (courseId) => {
    const isRemoving = selectedIds.includes(courseId);
    const nextCount = isRemoving
      ? selectedIds.length - 1
      : selectedIds.length + 1;

    cart.toggleCourse(direction.id, courseId);
    setTabOverride(nextCount === allIds.length ? TAB_FULL : TAB_CUSTOM);
  };

  let hint;
  if (tab === TAB_FULL) {
    hint = pack.percent
      ? `Все ${pack.totalCourses} курсов направления со скидкой ${pack.percent}%`
      : "Скидка за полный пакет недоступна для этого направления";
  } else if (current.isFull) {
    hint = `Выбраны все курсы направления — максимальная скидка ${current.percent}%`;
  } else if (current.selectedCount === 0) {
    hint = `Выберите 2 и более курса — скидка ${DISCOUNT_RULES.partialPercent}%, все ${allIds.length} — ${DISCOUNT_RULES.fullPercent}%`;
  } else if (current.selectedCount < DISCOUNT_RULES.minCoursesForDiscount) {
    hint = `Добавьте ещё курс — скидка ${DISCOUNT_RULES.partialPercent}%`;
  } else {
    hint = `Выберите все ${allIds.length} курсов — скидка ${DISCOUNT_RULES.fullPercent}%`;
  }

  const canEnroll = cart.pricing.count > 0;

  return (
    <section
      className="w-full py-10 px-6 sm:px-8 lg:px-16 lg:py-16"
      data-testid="course-details"
      data-course-id={direction.id}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,578px)] lg:justify-between lg:gap-12">
        {/* ───────── ЛЕВАЯ ЧАСТЬ ───────── */}
        <div className="flex flex-col lg:sticky lg:top-28 lg:pt-12">
          <Link
            href="/#courses"
            className="mb-6 text-[15px] font-medium text-[#D30B22] hover:underline"
          >
            ← Все направления
          </Link>
          <h1
            className="mb-8 text-[32px] font-medium leading-tight text-black"
            data-testid="course-title"
          >
            {direction.title}
          </h1>
          <p className="mb-10 text-[16px] font-medium leading-[1.3] text-black">
            {direction.description}
          </p>

          <button
            type="button"
            onClick={() => canEnroll && router.push("/enroll")}
            disabled={!canEnroll}
            title={canEnroll ? undefined : "Сначала выберите хотя бы один курс"}
            data-testid="enroll-button"
            className="inline-flex h-[80px] w-full max-w-[257px] items-center justify-center gap-[15px] rounded-[10px] bg-[#D30B22] px-[13px] text-[18px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#bd091e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>Записаться на курс</span>
            <img
              src={getAssetSrc(arrowIcon)}
              alt=""
              className="h-[30px] w-[30px] shrink-0 object-contain"
            />
          </button>
          <p
            aria-hidden={canEnroll}
            className={`mt-3 text-[13px] text-black/60 transition-opacity duration-200 ${
              canEnroll
                ? "pointer-events-none opacity-0 select-none"
                : "opacity-100"
            }`}
          >
            Выберите курсы справа, чтобы записаться
          </p>
        </div>

        {/* ───────── ПРАВАЯ ЧАСТЬ ───────── */}
        <div className="flex w-full flex-col items-center">
          <Robot className="mb-6 h-[176px] w-[160px] shrink-0" />

          <div
            maxTilt={8}
            lift={-3}
            className="w-full overflow-hidden rounded-[30px] border border-[#D30B22] bg-white"
          >
            <div
              role="tablist"
              className="grid h-[66px] grid-cols-2 gap-2 border-b border-[#D30B22]/15 p-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_FULL}
                data-testid="tab-full"
                onClick={() => setTabOverride(TAB_FULL)}
                className={`${TAB_BASE} ${tab === TAB_FULL ? TAB_ACTIVE : TAB_INACTIVE}`}
              >
                Полный пакет
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_CUSTOM}
                data-testid="tab-custom"
                onClick={() => setTabOverride(TAB_CUSTOM)}
                className={`${TAB_BASE} ${tab === TAB_CUSTOM ? TAB_ACTIVE : TAB_INACTIVE}`}
              >
                Подобрать курсы
              </button>
            </div>

            {/* Курсы направления: каждый выбирается независимо */}
            <ul>
              {direction.courses.map((course) => {
                const checked = selectedIds.includes(course.id);
                return (
                  <li key={course.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      data-testid={`course-${course.id}`}
                      onClick={() => handleToggleCourse(course.id)}
                      className={`grid w-full grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2 border-b border-[#D9D9D9] px-[10px] py-[14px] text-left transition-colors hover:bg-[#D30B22]/5 ${checked ? "bg-[#D30B22]/[0.04]" : ""}`}
                    >
                      <span className="min-w-0">
                        <span className="block text-[16px] font-medium text-black">
                          {course.title}
                        </span>
                        <span className="block text-[13px] font-normal leading-snug text-black/60">
                          {course.description}
                        </span>
                      </span>
                      <span className="text-center text-[16px] font-medium whitespace-nowrap text-black">
                        {formatMoney(course.price)} {CURRENCY_LABEL_TABLE}
                      </span>
                      <span className="flex justify-end">
                        <CheckCircle checked={checked} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Расчёт направления */}
            <div className="space-y-1 px-[10px] py-[14px] text-[16px] font-medium">
              <div className="flex justify-between text-black">
                <span>Выбрано курсов</span>
                <span data-testid="direction-selected">
                  {current.selectedCount} из {allIds.length}
                </span>
              </div>
              <div className="flex justify-between text-[#D30B22]">
                <span>
                  {tab === TAB_FULL ? "Общая сумма (все курсы)" : "Общая сумма"}
                </span>
                <AnimatedPrice
                  value={showEmpty ? 0 : view.subtotal}
                  suffix={` ${CURRENCY_LABEL_TABLE}`}
                  data-testid="course-total"
                />
              </div>
              <div className="flex justify-between text-black">
                <span>Скидка направления</span>
                <AnimatedPrice
                  value={showEmpty ? 0 : view.percent}
                  format={formatPercent}
                  suffix="%"
                  data-testid="direction-percent"
                />
              </div>
              <div className="flex justify-between text-black">
                <span>Экономия</span>
                <AnimatedPrice
                  value={showEmpty ? 0 : view.savings}
                  suffix={` ${CURRENCY_LABEL}`}
                  data-testid="direction-savings"
                />
              </div>
              <div className="flex justify-between border-t border-[#D9D9D9] pt-2 text-[#D30B22]">
                <span>Итого</span>
                <AnimatedPrice
                  value={showEmpty ? 0 : view.total}
                  suffix={` ${CURRENCY_LABEL}`}
                  data-testid="direction-total"
                />
              </div>
            </div>
          </div>
          {/* tint */}
          <p
            className="mt-3 min-h-[42px] w-full text-[14px] text-black/60 sm:min-h-[24px]"
            data-testid="direction-hint"
          >
            {hint}
          </p>

          <div className="mt-4 flex w-full flex-col gap-4">
            <button
              type="button"
              onClick={toggleAll}
              data-testid="select-all"
              className={`h-[52px] rounded-[10px] border border-[#D30B22] text-[16px] font-medium transition-colors ${allSelected ? "bg-white text-[#D30B22] hover:bg-[#D30B22]/5" : "bg-[#D30B22] text-white hover:bg-[#bd091e]"}`}
            >
              {allSelected
                ? "Снять выбор со всех курсов направления"
                : `Выбрать все курсы направления${pack.percent ? ` (−${pack.percent}%)` : ""}`}
            </button>
            <div className="[overflow-anchor:none] lg:min-h-[560px]">
              <CourseCartSummary />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
