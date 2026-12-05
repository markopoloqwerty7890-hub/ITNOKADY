"use client";

// Переиспользуемая страница подробностей курса (структура со 2-го скриншота).
//   <CourseDetails course={COURSES[0]} />
// Данные курса берутся из src/constants/coursesCatalog.js.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Robot from "../Robot/Robot";
import arrowIcon from "../../assets/arrow.png";
import { getAssetSrc } from "../../lib/asset-src";
import { CURRENCY_LABEL_TABLE } from "../../constants/coursesCatalog";
import { useCourseCart } from "../../hooks/useCourseCart";
import { getSelectedTotal, formatMoney } from "../../lib/coursePricing";
import CourseCartSummary from "./CourseCartSummary";
import "./courses-system.css";

const TAB_FULL = "full";
const TAB_CUSTOM = "custom";

function CheckCircle({ checked }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" stroke={checked ? "#D30B22" : "#C9C9C9"} strokeWidth="1.3" />
      {checked && <path d="M7.5 12.4l3 3 6-6.4" stroke="#D30B22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export default function CourseDetails({ course }) {
  const router = useRouter();
  const cart = useCourseCart();
  const allIds = course.modules.map((m) => m.id);

  // Черновик выбора модулей (используется, пока курс не добавлен в выбранные).
  // Когда курс уже в списке выбранных — источник правды это список.
  const [draft, setDraft] = useState(allIds);
  const [tabOverride, setTabOverride] = useState(null);

  const inCart = cart.has(course.id);
  const selected = inCart ? cart.getModuleIds(course.id) : draft;
  const isFull = selected.length === allIds.length;
  const tab = tabOverride ?? (isFull ? TAB_FULL : TAB_CUSTOM);
  const total = getSelectedTotal(course, selected);

  const applySelection = (ids) => {
    setDraft(ids);
    if (inCart) cart.setCourseModules(course.id, ids); // пустой выбор = курс убирается
  };

  const openFullTab = () => {
    setTabOverride(TAB_FULL);
    applySelection(allIds);
  };

  const toggleModule = (moduleId) => {
    const next = selected.includes(moduleId)
      ? selected.filter((id) => id !== moduleId)
      : allIds.filter((id) => id === moduleId || selected.includes(id)); // сохраняем порядок
    applySelection(next);
  };

  const toggleInCart = () => {
    if (inCart) {
      setDraft(selected);
      cart.removeCourse(course.id);
    } else if (selected.length > 0) {
      cart.setCourseModules(course.id, selected);
    }
  };

  const canEnroll = selected.length > 0 || cart.pricing.count > 0;
  const handleEnroll = () => {
    if (!canEnroll) return;
    // Текущий курс (с выбранными модулями) попадает в заявку вместе с остальными выбранными
    if (selected.length > 0 && !inCart) cart.setCourseModules(course.id, selected);
    router.push("/enroll");
  };

  return (
    <section className="w-full px-6 py-10 sm:px-8 lg:px-12 lg:py-16" data-testid="course-details" data-course-id={course.id}>
      <div className="mx-auto grid w-full max-w-[1098px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,578px)] lg:justify-between lg:gap-12">
        {/* ───────── ЛЕВАЯ ЧАСТЬ ───────── */}
        <div className="flex flex-col">
          <Link href="/#courses" className="mb-6 text-[15px] font-medium text-[#D30B22] hover:underline">
            ← Все курсы
          </Link>
          <h1 className="mb-8 text-[32px] font-medium leading-tight text-black" data-testid="course-title">
            {course.title}
          </h1>
          <p className="mb-10 text-[16px] font-medium leading-[1.3] text-black">{course.description}</p>

          <button
            type="button"
            onClick={handleEnroll}
            disabled={!canEnroll}
            data-testid="enroll-button"
            className="inline-flex h-[80px] w-full max-w-[257px] items-center justify-center gap-[15px] rounded-[10px] bg-[#D30B22] px-[13px] text-[18px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#bd091e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span>Записаться на курс</span>
            <img src={getAssetSrc(arrowIcon)} alt="" className="h-[30px] w-[30px] shrink-0 object-contain" />
          </button>
        </div>

        {/* ───────── ПРАВАЯ ЧАСТЬ ───────── */}
        <div className="flex w-full flex-col items-center">
          <Robot className="mb-6 h-[176px] w-[160px] shrink-0" />

          <div className="w-full overflow-hidden rounded-[30px] border border-[#D30B22] bg-white">
            {/* Вкладки */}
            <div role="tablist" className="grid h-[66px] grid-cols-2">
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_FULL}
                data-testid="tab-full"
                onClick={openFullTab}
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

            {/* Таблица модулей */}
            <ul>
              {course.modules.map((module) => {
                const checked = tab === TAB_FULL ? true : selected.includes(module.id);
                const rowClass = "grid w-full grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2 border-b border-[#D9D9D9] px-[10px] py-[17px] text-left text-[16px] font-medium text-black";
                const content = (
                  <>
                    <span>{module.title}</span>
                    <span className="text-center whitespace-nowrap">
                      {module.price} {CURRENCY_LABEL_TABLE}
                    </span>
                    <span className="flex justify-end">
                      <CheckCircle checked={checked} />
                    </span>
                  </>
                );
                return (
                  <li key={module.id}>
                    {tab === TAB_CUSTOM ? (
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        data-testid={`module-${module.id}`}
                        onClick={() => toggleModule(module.id)}
                        className={`${rowClass} transition-colors hover:bg-[#D30B22]/5 ${checked ? "" : "text-black/50"}`}
                      >
                        {content}
                      </button>
                    ) : (
                      <div data-testid={`module-${module.id}`} className={rowClass}>
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="grid grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2 px-[10px] py-[17px] text-[16px] font-medium text-[#D30B22]">
              <span>Общая сумма</span>
              <span className="text-center whitespace-nowrap" data-testid="course-total">
                {formatMoney(total)} {CURRENCY_LABEL_TABLE}
              </span>
              <span />
            </div>
          </div>

          {/* Выбор курса для покупки + общий расчёт */}
          <div className="mt-6 flex w-full flex-col gap-4">
            <button
              type="button"
              onClick={toggleInCart}
              disabled={!inCart && selected.length === 0}
              data-testid="cart-toggle"
              className={`h-[52px] rounded-[10px] border border-[#D30B22] text-[16px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${inCart ? "bg-white text-[#D30B22] hover:bg-[#D30B22]/5" : "bg-[#D30B22] text-white hover:bg-[#bd091e]"}`}
            >
              {inCart ? "Убрать из выбранных" : "Добавить к выбранным курсам"}
            </button>
            <CourseCartSummary />
          </div>
        </div>
      </div>
    </section>
  );
}
