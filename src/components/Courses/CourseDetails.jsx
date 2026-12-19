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
import AnimatedPrice from "../AnimatedPrice/AnimatedPrice";
import "./courses-system.css";

const formatPercent = (val) => String(Math.round(val));

const TAB_FULL = "full";
const TAB_CUSTOM = "custom";

const TAB_MOTION =
  "flex h-full items-center justify-center rounded-[21px] px-2 text-center text-[15px] font-medium leading-tight select-none transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-[16px]";

const ACCENTS = {
  red: {
    tabBase: `${TAB_MOTION} focus-visible:ring-[#D30B22]/40`,
    tabActive:
      "border border-[#B30A1E] bg-[#D30B22] text-white shadow-[0_6px_14px_-4px_rgba(211,11,34,0.5),0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] hover:shadow-[0_10px_20px_-6px_rgba(211,11,34,0.55),0_3px_6px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] active:shadow-[0_2px_4px_-1px_rgba(211,11,34,0.4),inset_0_2px_4px_rgba(0,0,0,0.2)]",
    tabInactive:
      "border border-[#D30B22]/35 bg-white text-[#D30B22] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_3px_6px_-2px_rgba(0,0,0,0.08),inset_0_-2px_0_rgba(211,11,34,0.06)] hover:border-[#D30B22]/60 hover:bg-[#FFF7F8] hover:shadow-[0_6px_12px_-4px_rgba(0,0,0,0.14),0_2px_3px_rgba(0,0,0,0.06),inset_0_-2px_0_rgba(211,11,34,0.08)] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)]",
    text: "text-[#D30B22]",
    button: "bg-[#D30B22] hover:bg-[#bd091e]",
    card: "border-[#D30B22]",
    tablist: "border-[#D30B22]/15",
    rowHover: "hover:bg-[#D30B22]/5",
    rowChecked: "bg-[#D30B22]/[0.04]",
    selectAllOn: "border-[#D30B22] bg-white text-[#D30B22] hover:bg-[#D30B22]/5",
    selectAllOff: "border-[#D30B22] bg-[#D30B22] text-white hover:bg-[#bd091e]",
    check: "#D30B22",
  },
  blue: {
    tabBase: `${TAB_MOTION} focus-visible:ring-[#0897b9]/40`,
    tabActive:
      "border border-[#067e96] bg-[#0897b9] text-white shadow-[0_6px_14px_-4px_rgba(8,151,185,0.5),0_2px_4px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] hover:shadow-[0_10px_20px_-6px_rgba(8,151,185,0.55),0_3px_6px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-3px_0_rgba(0,0,0,0.14)] active:shadow-[0_2px_4px_-1px_rgba(8,151,185,0.4),inset_0_2px_4px_rgba(0,0,0,0.2)]",
    tabInactive:
      "border border-[#0897b9]/35 bg-white text-[#0897b9] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_3px_6px_-2px_rgba(0,0,0,0.08),inset_0_-2px_0_rgba(8,151,185,0.06)] hover:border-[#0897b9]/60 hover:bg-[#F3FBFD] hover:shadow-[0_6px_12px_-4px_rgba(0,0,0,0.14),0_2px_3px_rgba(0,0,0,0.06),inset_0_-2px_0_rgba(8,151,185,0.08)] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.12)]",
    text: "text-[#0897b9]",
    button: "bg-[#0897b9] hover:bg-[#087e96]",
    card: "border-[#0897b9]",
    tablist: "border-[#0897b9]/15",
    rowHover: "hover:bg-[#0897b9]/5",
    rowChecked: "bg-[#0897b9]/[0.04]",
    selectAllOn: "border-[#0897b9] bg-white text-[#0897b9] hover:bg-[#0897b9]/5",
    selectAllOff: "border-[#0897b9] bg-[#0897b9] text-white hover:bg-[#087e96]",
    check: "#0897b9",
  },
};

function CheckCircle({ checked, color }) {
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
        stroke={checked ? color : "#C9C9C9"}
        strokeWidth="1.3"
        fill={checked ? color : "none"}
        fillOpacity={checked ? 0.08 : 0}
      />
      {checked && (
        <path
          d="M7.5 12.4l3 3 6-6.4"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function CourseDetails({
  direction,
  accent = "red",
  selection = "cart",
  backHref = "/#courses",
  backLabel = "← Все направления",
  enrollHref = "/enroll",
  robotColor = "default",
  robotClassName = "mb-6 h-[176px] w-[160px] shrink-0",
  showCart = true,
  showIntro = true,
  rules = DISCOUNT_RULES,
}) {
  const theme = ACCENTS[accent] ?? ACCENTS.red;
  const router = useRouter();
  const cart = useCourseCart();
  const packageIds = direction.courses.filter((course) => course.discountEligible !== false).map((course) => course.id);
  const packageIdSet = new Set(packageIds);
  const addOnIds = direction.courses.filter((course) => course.discountEligible === false).map((course) => course.id);
  const [localSelectedIds, setLocalSelectedIds] = useState(packageIds);
  const isLocalSelection = selection === "local";
  const selectedIds = isLocalSelection ? localSelectedIds : cart.getSelected(direction.id);
  const selectedPackageCount = selectedIds.filter((id) => packageIdSet.has(id)).length;
  const allSelected = packageIds.length > 0 && selectedPackageCount === packageIds.length;
  const [tabOverride, setTabOverride] = useState(null);
  const tab =
    tabOverride ??
    (selectedIds.length > 0 && !allSelected ? TAB_CUSTOM : TAB_FULL);

  // Расчёт ТОЛЬКО этого направления: по выбору (вкладка "Подобрать") или по полному пакету
  const current = calculateDirectionPricing(direction, selectedIds, rules);
  const selectedAddOns = selectedIds.filter((id) => addOnIds.includes(id));
  const pack = calculateDirectionPricing(direction, [...packageIds, ...selectedAddOns], rules);
  const view = tab === TAB_FULL ? pack : current;
  const showEmpty = tab === TAB_CUSTOM && current.selectedCount === 0;

  if (direction.pricingAvailable === false) {
    return (
      <section className="w-full px-6 py-10 sm:px-8 lg:px-16 lg:py-16" data-testid="course-details" data-course-id={direction.id}>
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,578px)] lg:justify-between lg:gap-12">
          <div>
            <Link href={backHref} className={`mb-6 inline-block text-[15px] font-medium hover:underline ${theme.text}`}>
              {backLabel}
            </Link>
            <h1 className="mb-6 text-[32px] font-medium leading-tight text-black">{direction.title}</h1>
            <p className="text-[16px] leading-relaxed text-black/70">Стоимость курса уточняется.</p>
            {direction.courses?.length > 0 && (
              <ul className="mt-5 space-y-3" aria-label="Количество занятий">
                {direction.courses.map((course) => (
                  <li key={course.id} className="flex justify-between gap-5 border-b border-black/10 pb-2 text-[15px]">
                    <span>{course.title}</span>
                    {(course.durationLabel || course.lessonCount != null) && <strong>{course.durationLabel ?? `${course.lessonCount} уроков`}</strong>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    );
  }

  const applySelection = (nextIds) => {
    if (isLocalSelection) {
      setLocalSelectedIds(nextIds);
      return;
    }
    cart.setDirectionCourses(direction.id, nextIds);
  };

  const toggleAll = () => {
    const remainingAddOns = selectedIds.filter((id) => !packageIdSet.has(id));
    const nextIds = allSelected ? remainingAddOns : [...new Set([...remainingAddOns, ...packageIds])];
    applySelection(nextIds);
    setTabOverride(allSelected ? null : TAB_FULL);
  };

  const handleToggleCourse = (courseId) => {
    const isRemoving = selectedIds.includes(courseId);
    const nextIds = isRemoving
      ? selectedIds.filter((id) => id !== courseId)
      : [...selectedIds, courseId];
    const nextPackageCount = nextIds.filter((id) => packageIdSet.has(id)).length;
    if (isLocalSelection) {
      setLocalSelectedIds(nextIds);
    } else {
      cart.toggleCourse(direction.id, courseId);
    }
    setTabOverride(nextPackageCount === packageIds.length && packageIds.length > 0 ? TAB_FULL : TAB_CUSTOM);
  };

  let hint;
  if (direction.discountsEnabled === false) {
    hint = "Скидки на этот курс не применяются";
  } else if (rules.fullPercent === 0 && rules.partialPercent === 0) {
    hint = tab === TAB_FULL
      ? "Полный пакет включает все курсы"
      : "Отметьте курсы, чтобы пересчитать стоимость";
  } else if (tab === TAB_FULL) {
    hint = pack.components.some((component) => component.percent > 0)
      ? `Полный пакет: ${formatMoney(pack.total)} ${CURRENCY_LABEL}`
      : "Скидка за полный пакет недоступна для этого направления";
  } else if (current.isFull) {
    hint = `Выбраны все основные курсы направления — скидка ${rules.fullPercent}%`;
  } else if (current.discountGroupCount > 1) {
    hint = `Скидка рассчитывается отдельно по каждой группе: ${rules.partialPercent}% за частичный выбор, ${rules.fullPercent}% за полный набор группы`;
  } else if (current.discountEligibleSelectedCount === 0) {
    hint = `Выберите 2 и более основных курса — скидка ${rules.partialPercent}%, все основные курсы — ${rules.fullPercent}%`;
  } else if (current.discountEligibleSelectedCount < rules.minCoursesForDiscount) {
    hint = `Добавьте ещё курс — скидка ${rules.partialPercent}%`;
  } else {
    hint = `Выберите все основные курсы направления — скидка ${rules.fullPercent}%`;
  }

  const canEnroll = selectedIds.length > 0;
  const hasDiscount = direction.discountsEnabled !== false && (rules.fullPercent > 0 || rules.partialPercent > 0);
  const configuredDiscountGroups = direction.discountGroups ?? [];
  const packageCourses = direction.courses.filter((course) => course.discountEligible !== false);
  const courseSections = configuredDiscountGroups.length
    ? configuredDiscountGroups
        .map((group) => ({
          id: group.id,
          title: group.title,
          courses: packageCourses.filter((course) => (course.discountGroupId ?? direction.id) === group.id),
        }))
        .filter((group) => group.courses.length > 0)
    : [{ id: direction.id, title: "", courses: packageCourses }];
  const hasSeparateSections = courseSections.length > 1 || addOnIds.length > 0;
  const descriptionCourses = direction.courses.filter((course) => course.description);
  const renderCourseRows = (courses) => (
    <ul>
      {courses.map((course) => {
        const checked = selectedIds.includes(course.id);
        return (
          <li key={course.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={checked}
              data-testid={`course-${course.id}`}
              onClick={() => handleToggleCourse(course.id)}
              className={`grid w-full grid-cols-[minmax(0,1fr)_96px_32px] items-center gap-2 border-b border-[#D9D9D9] px-[10px] py-[14px] text-left transition-colors ${theme.rowHover} ${checked ? theme.rowChecked : ""}`}
            >
              <span className="min-w-0">
                <span className="block text-[16px] font-medium text-black">{course.title}</span>
                {(course.durationLabel || course.lessonCount != null) ? <span className="block text-[13px] font-normal text-black/60">{course.durationLabel ?? `${course.lessonCount} уроков`}</span> : null}
              </span>
              <span className="text-center text-[16px] font-medium whitespace-nowrap text-black">{formatMoney(course.price)} {CURRENCY_LABEL_TABLE}</span>
              <span className="flex justify-end"><CheckCircle checked={checked} color={theme.check} /></span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      className={showIntro ? "w-full pt-10 px-6 sm:px-8 lg:px-16 lg:pt-16" : "w-full"}
      data-testid="course-details"
      data-course-id={direction.id}
      data-accent={accent}
    >
      <div className={showIntro ? "mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,578px)] lg:justify-between lg:gap-12" : "flex w-full flex-col items-center"}>
        {showIntro && <div className="flex flex-col lg:pt-12">
          <Link
            href={backHref}
            className={`mb-6 text-[15px] font-medium hover:underline ${theme.text}`}
          >
            {backLabel}
          </Link>
          <h1
            className="mb-8 text-[32px] font-medium leading-tight text-black"
            data-testid="course-title"
          >
            {direction.title}
          </h1>
          {direction.introDescription && (
            <p className="mb-6 max-w-[38rem] text-[15px] leading-[1.55] text-black/75">
              {direction.introDescription}
            </p>
          )}
          <div className="mb-10 max-w-[38rem] text-[15px] leading-[1.55] text-black/75">
            {descriptionCourses.map((course, courseIndex) => {
              const paragraphs = course.description.split(/(?<=[.!?])\s+/).filter(Boolean);
              return (
                <div key={course.id} className={courseIndex > 0 ? "mt-6" : ""}>
                  {descriptionCourses.length > 1 && (
                    <h2 className="mb-2 text-[16px] font-semibold leading-snug text-black">
                      {course.title}
                    </h2>
                  )}
                  {paragraphs.map((paragraph, paragraphIndex) => (
                    <div key={`${course.id}-${paragraphIndex}`}>
                      {paragraphIndex > 0 && <hr className="my-3 border-black/15" />}
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => canEnroll && router.push(enrollHref)}
            disabled={!canEnroll}
            title={canEnroll ? undefined : "Сначала выберите хотя бы один курс"}
            data-testid="enroll-button"
            className={`inline-flex h-[80px] w-full max-w-[257px] items-center justify-center gap-[15px] rounded-[10px] px-[13px] text-[18px] font-medium text-white shadow-[0_15px_7.5px_rgba(0,0,0,0.25)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${theme.button}`}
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
        </div>}

        {/* ───────── ПРАВАЯ ЧАСТЬ ───────── */}
        <div className="flex w-full flex-col items-center">
          <Robot color={robotColor} className={robotClassName} />

          <div className={`w-full overflow-hidden rounded-[30px] border bg-white ${theme.card}`}>
            {direction.discountsEnabled !== false && <div
              role="tablist"
              className={`grid h-[66px] grid-cols-2 gap-2 border-b p-2 ${theme.tablist}`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_FULL}
                data-testid="tab-full"
                onClick={() => setTabOverride(TAB_FULL)}
                className={`${theme.tabBase} ${tab === TAB_FULL ? theme.tabActive : theme.tabInactive}`}
              >
                Полный пакет
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === TAB_CUSTOM}
                data-testid="tab-custom"
                onClick={() => setTabOverride(TAB_CUSTOM)}
                className={`${theme.tabBase} ${tab === TAB_CUSTOM ? theme.tabActive : theme.tabInactive}`}
              >
                Подобрать курсы
              </button>
            </div>}

            {/* Каждый курс выбирается независимо; группы имеют отдельный расчёт скидки. */}
            {direction.id === "python" && addOnIds.length > 0 && (
              <section className="mt-2 border-t-2 border-dashed border-[#D9D9D9]">
                <h3 className="px-[10px] pt-3 pb-1 text-[14px] font-semibold text-black/70">Отдельно, вне пакета</h3>
                {renderCourseRows(direction.courses.filter((course) => course.discountEligible === false))}
              </section>
            )}
            {courseSections.map((group) => (
              <section key={group.id}>
                {hasSeparateSections && <h3 className="border-t border-[#D9D9D9] px-[10px] pt-3 pb-1 text-[14px] font-semibold text-black/70">{group.title}</h3>}
                {renderCourseRows(group.courses)}
              </section>
            ))}
            {direction.id !== "python" && addOnIds.length > 0 && (
              <section className="mt-2 border-t-2 border-dashed border-[#D9D9D9]">
                <h3 className="px-[10px] pt-3 pb-1 text-[14px] font-semibold text-black/70">Отдельно, вне пакета</h3>
                {renderCourseRows(direction.courses.filter((course) => course.discountEligible === false))}
              </section>
            )}

            {/* Расчёт направления */}
            <div className="space-y-1 px-[10px] py-[14px] text-[16px] font-medium">
              <div className="flex justify-between text-black">
                <span>{addOnIds.length ? "Выбрано основных курсов" : "Выбрано курсов"}</span>
                <span data-testid="direction-selected">
                  {current.discountEligibleSelectedCount} из {current.totalDiscountCourses}
                </span>
              </div>
              {view.components.map((component) => (
                <div key={component.id} className={view.components.length > 1 ? "space-y-1 border-t border-[#D9D9D9] pt-2" : "space-y-1"}>
                  {view.components.length > 1 && <p className="font-semibold text-black">{component.title}</p>}
                  <div className="flex justify-between text-black">
                    <span>{direction.discountsEnabled === false ? "Стоимость курса" : tab === TAB_FULL ? "Сумма пакета" : "Сумма без скидки"}</span>
                    <AnimatedPrice value={showEmpty ? 0 : component.subtotal} suffix={` ${CURRENCY_LABEL_TABLE}`} />
                  </div>
                  {hasDiscount && !component.isAddon && (
                    <>
                      <div className="flex justify-between text-black">
                        <span>Скидка направления</span>
                        <AnimatedPrice value={showEmpty ? 0 : component.percent} format={formatPercent} suffix="%" />
                      </div>
                      <div className="flex justify-between text-black">
                        <span>Экономия</span>
                        <AnimatedPrice value={showEmpty ? 0 : component.savings} suffix={` ${CURRENCY_LABEL}`} />
                      </div>
                    </>
                  )}
                  {component.isAddon && <div className="flex justify-between text-black/60"><span>Без скидки</span><span>—</span></div>}
                  <div className={`flex justify-between ${theme.text}`}>
                    <span>Итого</span>
                    <AnimatedPrice value={showEmpty ? 0 : component.total} suffix={` ${CURRENCY_LABEL}`} />
                  </div>
                </div>
              ))}
              <div className={`flex justify-between border-t border-[#D9D9D9] pt-2 ${theme.text}`}>
                <span>Общая сумма</span>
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
            {direction.discountsEnabled !== false && <button
              type="button"
              onClick={toggleAll}
              data-testid="select-all"
              className={`h-[52px] rounded-[10px] border text-[16px] font-medium transition-colors ${allSelected ? theme.selectAllOn : theme.selectAllOff}`}
            >
              {allSelected
                ? "Снять выбор со всех основных курсов"
                : `Выбрать все основные курсы направления${pack.components.some((component) => component.percent > 0) ? ` (−${rules.fullPercent}%)` : ""}`}
            </button>}
            {showCart && (
              <div className="[overflow-anchor:none]">
                <CourseCartSummary directionId={direction.id} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
