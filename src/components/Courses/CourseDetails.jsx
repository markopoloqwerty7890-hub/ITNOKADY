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
import { CURRENCY_LABEL, CURRENCY_LABEL_TABLE, DISCOUNT_RULES } from "../../constants/coursesCatalog";
import { useCourseCart } from "../../hooks/useCourseCart";
import { calculateDirectionPricing, formatMoney } from "../../lib/coursePricing";
import CourseCartSummary from "./CourseCartSummary";
import "./courses-system.css";

const TAB_FULL = "full";
const TAB_CUSTOM = "custom";

function CheckCircle({ checked }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" stroke={checked ? "#D30B22" : "#C9C9C9"} strokeWidth="1.3" fill={checked ? "#D30B22" : "none"} fillOpacity={checked ? 0.08 : 0} />
      {checked && <path d="M7.5 12.4l3 3 6-6.4" stroke="#D30B22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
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
  const tab = tabOverride ?? (selectedIds.length > 0 && !allSelected ? TAB_CUSTOM : TAB_FULL);

  // Расчёт ТОЛЬКО этого направления: по выбору (вкладка "Подобрать") или по полному пакету
  const current = calculateDirectionPricing(direction, selectedIds);
  const pack = calculateDirectionPricing(direction, allIds);
  const view = tab === TAB_FULL ? pack : current;
  const showEmpty = tab === TAB_CUSTOM && current.selectedCount === 0;

  const toggleAll = () => cart.setDirectionCourses(direction.id, allSelected ? [] : allIds);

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
    <section className="w-full px-6 py-10 sm:px-8 lg:px-12 lg:py-16" data-testid="course-details" data-course-id={direction.id}>
      <div className="mx-auto grid w-full max-w-[1098px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,578px)] lg:justify-between lg:gap-12">
        {/* ───────── ЛЕВАЯ ЧАСТЬ ───────── */}
        <div className="flex flex-col">
          <Link href="/#courses" className="mb-6 text-[15px] font-medium text-[#D30B22] hover:underline">
            ← Все направления
          </Link>
          <h1 className="mb-8 text-[32px] font-medium leading-tight text-black" data-testid="course-title">
            {direction.title}
          </h1>
          <p className="mb-10 text-[16px] font-medium leading-[1.3] text-black">{direction.description}</p>

          <button
            type="button"
            onClick={() => canEnroll && router.push("/enroll")}
            disabled={!canEnroll}
            title={canEnroll ? undefined : "Сначала выберите хотя бы один курс"}
            data-testid="enroll-button"
            className="inline-flex h-[80px] w-full max-w-[257px] items-center justify-center gap-[15px] rounded-[10px] bg-[#D30B22] px-[13px] text-[18px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#bd091e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>Записаться на курс</span>
            <img src={getAssetSrc(arrowIcon)} alt="" className="h-[30px] w-[30px] shrink-0 object-contain" />
          </button>
          {!canEnroll && <p className="mt-3 text-[13px] text-black/60">Выберите курсы справа, чтобы записаться</p>}
        </div>

        {/* ───────── ПРАВАЯ ЧАСТЬ ───────── */}
        <div className="flex w-full flex-col items-center">
          <Robot className="mb-6 h-[176px] w-[160px] shrink-0" />

          <div className="w-full overflow-hidden rounded-[30px] border border-[#D30B22] bg-white">
            <div role="tablist" className="grid h-[66px] grid-cols-2">
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_FULL}
                data-testid="tab-full"
                onClick={() => setTabOverride(TAB_FULL)}
                className={`rounded-br-[30px] text-[16px] font-medium transition-colors ${tab === TAB_FULL ? "bg-[#D30B22] text-white" : "border-b border-r border-[#D30B22] bg-white text-[#D30B22]"}`}
              >
                Полный пакет
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_CUSTOM}
                data-testid="tab-custom"
                onClick={() => setTabOverride(TAB_CUSTOM)}
                className={`rounded-bl-[30px] text-[16px] font-medium transition-colors ${tab === TAB_CUSTOM ? "bg-[#D30B22] text-white" : "border-b border-l border-[#D30B22] bg-white text-[#D30B22]"}`}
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
                      onClick={() => cart.toggleCourse(direction.id, course.id)}
                      className={`grid w-full grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2 border-b border-[#D9D9D9] px-[10px] py-[14px] text-left transition-colors hover:bg-[#D30B22]/5 ${checked ? "bg-[#D30B22]/[0.04]" : ""}`}
                    >
                      <span className="min-w-0">
                        <span className="block text-[16px] font-medium text-black">{course.title}</span>
                        <span className="block text-[13px] font-normal leading-snug text-black/60">{course.description}</span>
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
                <span data-testid="direction-selected">{current.selectedCount} из {allIds.length}</span>
              </div>
              <div className="flex justify-between text-[#D30B22]">
                <span>{tab === TAB_FULL ? "Общая сумма (все курсы)" : "Общая сумма"}</span>
                <span data-testid="course-total">{showEmpty ? "0" : formatMoney(view.subtotal)} {CURRENCY_LABEL_TABLE}</span>
              </div>
              <div className="flex justify-between text-black">
                <span>Скидка направления</span>
                <span data-testid="direction-percent">{showEmpty ? 0 : view.percent}%</span>
              </div>
              <div className="flex justify-between text-black">
                <span>Экономия</span>
                <span data-testid="direction-savings">{showEmpty ? "0" : formatMoney(view.savings)} {CURRENCY_LABEL}</span>
              </div>
              <div className="flex justify-between border-t border-[#D9D9D9] pt-2 text-[#D30B22]">
                <span>Итого</span>
                <span data-testid="direction-total">{showEmpty ? "0" : formatMoney(view.total)} {CURRENCY_LABEL}</span>
              </div>
            </div>
          </div>

          <p className="mt-3 w-full text-[14px] text-black/60" data-testid="direction-hint">{hint}</p>

          <div className="mt-4 flex w-full flex-col gap-4">
            <button
              type="button"
              onClick={toggleAll}
              data-testid="select-all"
              className={`h-[52px] rounded-[10px] border border-[#D30B22] text-[16px] font-medium transition-colors ${allSelected ? "bg-white text-[#D30B22] hover:bg-[#D30B22]/5" : "bg-[#D30B22] text-white hover:bg-[#bd091e]"}`}
            >
              {allSelected ? "Снять выбор со всех курсов направления" : `Выбрать все курсы направления${pack.percent ? ` (−${pack.percent}%)` : ""}`}
            </button>
            <CourseCartSummary />
          </div>
        </div>
      </div>
    </section>
  );
}
