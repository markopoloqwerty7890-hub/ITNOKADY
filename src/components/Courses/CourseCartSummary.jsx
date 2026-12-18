"use client";

// Корзина выбранных курсов: сгруппирована по направлениям, скидка и экономия
// считаются отдельно для каждого направления.
//   <CourseCartSummary />            — с кнопками удаления (страница направления)
//   <CourseCartSummary readOnly />   — только просмотр
import Link from "next/link";
import { CURRENCY_LABEL, DISCOUNT_RULES } from "../../constants/coursesCatalog";
import { useCourseCart } from "../../hooks/useCourseCart";
import { formatMoney } from "../../lib/coursePricing";
import TiltCard from "../TiltCard/TiltCard";
import AnimatedPrice from "../AnimatedPrice/AnimatedPrice";

const formatPercent = (val) => String(Math.round(val));

function Row({ label, value, strong = false, accent = false, testId }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${strong ? "text-[18px] font-bold" : "text-[15px]"} ${accent ? "text-[#D30B22]" : "text-black"}`}>
      <span>{label}</span>
      <span data-testid={testId} className="whitespace-nowrap font-medium">{value}</span>
    </div>
  );
}

function discountHint(group) {
  if (!group.discountsEnabled) return null;
  if (group.isFull) return null;
  if (group.discountGroupCount > 1) {
    return `Скидка рассчитывается отдельно для каждой группы: ${DISCOUNT_RULES.partialPercent}% за частичный выбор и ${DISCOUNT_RULES.fullPercent}% за полный набор группы`;
  }
  if (group.discountEligibleSelectedCount < DISCOUNT_RULES.minCoursesForDiscount) {
    return `Выберите ещё курс — скидка ${DISCOUNT_RULES.partialPercent}% на выбранные курсы направления`;
  }
  return `Выберите все ${group.totalDiscountCourses} основных курсов направления — скидка ${DISCOUNT_RULES.fullPercent}%`;
}

export default function CourseCartSummary({
  readOnly = false,
  className = "",
  tilt = true,
  directionId,
}) {
  const { pricing, removeCourse, removeDirection, clear } = useCourseCart();
  const groups = directionId ? pricing.groups.filter((group) => group.directionId === directionId) : pricing.groups;
  const count = groups.reduce((sum, group) => sum + group.selectedCount, 0);
  const subtotal = groups.reduce((sum, group) => sum + group.subtotal, 0);
  const savings = groups.reduce((sum, group) => sum + group.savings, 0);
  const total = groups.reduce((sum, group) => sum + group.total, 0);

  if (count === 0) {
    return (
      <div data-testid="cart-empty" className={`rounded-[20px] border border-dashed border-[#D30B22]/40 px-5 py-4 text-[15px] text-black/60 ${className}`}>
        Выбранных курсов пока нет.{" "}
        <Link href="/#courses" className="font-medium text-[#D30B22] hover:underline">
          Выбрать направление
        </Link>
      </div>
    );
  }

  return (
    <TiltCard
      as="section"
      maxTilt={8}
      lift={-3}
      tiltDisabled={!tilt}
      data-testid="cart-summary"
      aria-label="Выбранные курсы"
      className={`rounded-[20px] border border-[#D30B22] bg-white p-5 ${className}`}
    >
      <h3 className="mb-3 text-[18px] font-bold text-black">Выбранные курсы</h3>

      <div className="space-y-4">
        {groups.map((group) => {
          const hint = discountHint(group);
          return (
            <div key={group.directionId} data-testid={`cart-group-${group.directionId}`} className="rounded-[4px] border border-black/10 p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <Link href={`/courses/${group.directionId}`} className="text-[16px] font-bold text-black hover:text-[#D30B22]">
                  {group.title}
                </Link>
                <span className="text-[13px] text-black/60">
                  {group.discountEligibleSelectedCount === group.selectedCount
                    ? `Выбрано: ${group.selectedCount} из ${group.totalCourseCount}`
                    : `Основных курсов выбрано: ${group.discountEligibleSelectedCount} из ${group.totalDiscountCourses}`}
                </span>
              </div>

              <ul className="mb-3 divide-y divide-black/5">
                {group.courses.map((course) => (
                  <li key={course.id} data-testid={`cart-course-${course.id}`} className="flex items-center justify-between gap-3 py-1.5 text-[15px] text-black">
                    <span className="min-w-0 flex-1">
                      {course.title}
                      {(course.durationLabel || course.lessonCount != null) && (
                        <span className="block text-[12px] text-black/60">
                          {course.durationLabel ?? `${course.lessonCount} уроков`}
                        </span>
                      )}
                    </span>
                    <span className="whitespace-nowrap">{formatMoney(course.price)} {CURRENCY_LABEL}</span>
                    {!readOnly && (
                      <button
                        type="button"
                        aria-label={`Убрать курс ${course.title}`}
                        data-testid={`cart-remove-${course.id}`}
                        onClick={() => removeCourse(group.directionId, course.id)}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#D30B22] transition hover:bg-[#D30B22] hover:text-white"
                      >
                        ×
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-black/10 pt-2">
                {group.components.map((component) => (
                  <div key={component.id} className="space-y-1">
                    {group.components.length > 1 && <p className="text-[14px] font-semibold text-black">{component.title}</p>}
                    <Row
                      label={group.discountsEnabled ? "Стоимость без скидки:" : "Стоимость:"}
                      value={<AnimatedPrice value={component.subtotal} suffix={` ${CURRENCY_LABEL}`} />}
                    />
                    {!component.isAddon && group.discountsEnabled && <>
                      <Row
                        label="Скидка направления:"
                        value={<AnimatedPrice value={component.percent} format={formatPercent} suffix="%" />}
                        accent={component.percent > 0}
                        testId={`cart-percent-${group.directionId}-${component.id}`}
                      />
                      <Row
                        label="Экономия:"
                        value={<AnimatedPrice value={component.savings} suffix={` ${CURRENCY_LABEL}`} />}
                        accent={component.savings > 0}
                        testId={`cart-savings-${group.directionId}-${component.id}`}
                      />
                    </>}
                    {component.isAddon && <Row label="Скидка:" value="0%" />}
                    <Row
                      label={group.components.length > 1 ? "Итого:" : "Итого по направлению:"}
                      value={<AnimatedPrice value={component.total} suffix={` ${CURRENCY_LABEL}`} />}
                      testId={`cart-component-total-${group.directionId}-${component.id}`}
                    />
                  </div>
                ))}
                <div className="space-y-1 border-t border-black/10 pt-2">
                  <Row label={group.discountsEnabled ? "Стоимость без скидок:" : "Стоимость:"} value={<AnimatedPrice value={group.subtotal} suffix={` ${CURRENCY_LABEL}`} />} />
                  {group.discountsEnabled && <Row label="Общая экономия:" value={<AnimatedPrice value={group.savings} suffix={` ${CURRENCY_LABEL}`} />} accent={group.savings > 0} testId={`cart-savings-${group.directionId}`} />}
                  <Row label="Итого по направлению:" value={<AnimatedPrice value={group.total} suffix={` ${CURRENCY_LABEL}`} />} testId={`cart-group-total-${group.directionId}`} />
                </div>
              </div>
              {group.isFull && (
                <span className="mt-2 inline-block rounded-full bg-[#D30B22] px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-white">
                  Все курсы направления
                </span>
              )}
              {hint && <p className="mt-2 text-[13px] text-black/60">{hint}</p>}
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 border-t border-black/10 pt-3">
        <Row label="Всего курсов:" value={count} testId="cart-count" />
        <Row
          label="Общая стоимость без скидок:"
          value={<AnimatedPrice value={subtotal} suffix={` ${CURRENCY_LABEL}`} />}
          testId="cart-subtotal"
        />
        <Row
          label="Общая сумма скидок:"
          value={<AnimatedPrice value={savings} suffix={` ${CURRENCY_LABEL}`} />}
          accent={savings > 0}
          testId="cart-savings"
        />
        <div className="border-t border-black/10 pt-2">
          <Row
            label="Итого к оплате:"
            value={<AnimatedPrice value={total} suffix={` ${CURRENCY_LABEL}`} />}
            strong
            accent
            testId="cart-total"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px]">
        <Link href="/#courses" className="font-medium text-[#D30B22] hover:underline">
          ← К списку направлений
        </Link>
        {!readOnly && (
          <button type="button" data-testid="cart-clear" onClick={() => directionId ? removeDirection(directionId) : clear()} className="font-medium text-black/60 hover:text-[#D30B22]">
            Очистить корзину
          </button>
        )}
      </div>
    </TiltCard>
  );
}
