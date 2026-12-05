"use client";

// Блок "Выбранные курсы": список, количество, стоимость без скидки,
// скидка, экономия и итог. Используется на странице курса и в форме /enroll.
//   <CourseCartSummary />                  — с кнопками удаления/очистки
//   <CourseCartSummary readOnly />         — только просмотр (для /enroll)
import Link from "next/link";
import { CURRENCY_LABEL, DISCOUNT_RULES } from "../../constants/coursesCatalog";
import { useCourseCart } from "../../hooks/useCourseCart";
import { formatMoney } from "../../lib/coursePricing";

function Row({ label, value, strong = false, accent = false }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${strong ? "text-[18px] font-bold" : "text-[15px]"} ${accent ? "text-[#D30B22]" : "text-black"}`}>
      <span>{label}</span>
      <span className="whitespace-nowrap font-medium">{value}</span>
    </div>
  );
}

export default function CourseCartSummary({ readOnly = false, className = "" }) {
  const { pricing, removeCourse, clear } = useCourseCart();
  const { count, subtotal, percent, savings, total, isFullPackage, catalogSize, lines } = pricing;

  if (count === 0) {
    if (readOnly) return null;
    return (
      <div data-testid="cart-empty" className={`rounded-[20px] border border-dashed border-[#D30B22]/40 px-5 py-4 text-[15px] text-black/60 ${className}`}>
        Выбранных курсов пока нет. Добавьте курс, чтобы увидеть стоимость и скидку.
      </div>
    );
  }

  let hint = null;
  if (!isFullPackage) {
    if (count < DISCOUNT_RULES.minCoursesForDiscount) {
      hint = `Добавьте ещё курс — скидка ${DISCOUNT_RULES.multiCoursePercent}% на все выбранные`;
    } else {
      hint = `Выберите все ${catalogSize} курсов — скидка ${DISCOUNT_RULES.fullPackagePercent}%`;
    }
  }

  return (
    <section data-testid="cart-summary" aria-label="Выбранные курсы" className={`rounded-[20px] border border-[#D30B22] bg-white p-5 ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-[18px] font-bold text-black">Выбранные курсы</h3>
        {isFullPackage && (
          <span data-testid="cart-full-badge" className="rounded-full bg-[#D30B22] px-3 py-1 text-[13px] font-bold uppercase tracking-wide text-white">
            Полный пакет
          </span>
        )}
      </div>

      <ul className="mb-4 flex flex-wrap gap-2">
        {lines.map((line) => (
          <li key={line.courseId} data-testid={`cart-chip-${line.courseId}`} className="flex items-center gap-2 rounded-full border border-[#D30B22]/40 py-1 pl-3 pr-1.5 text-[14px] text-black">
            <Link href={`/courses/${line.courseId}`} className="hover:text-[#D30B22]">
              {line.title}
            </Link>
            {!readOnly && (
              <button
                type="button"
                aria-label={`Убрать курс ${line.title}`}
                data-testid={`cart-remove-${line.courseId}`}
                onClick={() => removeCourse(line.courseId)}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#D30B22] transition hover:bg-[#D30B22] hover:text-white"
              >
                ×
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="space-y-2 border-t border-black/10 pt-3">
        <Row label="Количество курсов:" value={count} />
        <Row label="Стоимость без скидки:" value={`${formatMoney(subtotal)} ${CURRENCY_LABEL}`} />
        <Row label="Скидка:" value={`${percent}%`} accent={percent > 0} />
        <Row label="Экономия:" value={`${formatMoney(savings)} ${CURRENCY_LABEL}`} accent={savings > 0} />
        <div className="border-t border-black/10 pt-2">
          <Row label="Итого:" value={`${formatMoney(total)} ${CURRENCY_LABEL}`} strong accent />
        </div>
      </div>

      {hint && <p className="mt-3 text-[13px] text-black/60">{hint}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px]">
        <Link href="/#courses" className="font-medium text-[#D30B22] hover:underline">
          {readOnly ? "Изменить выбор" : "← К списку курсов"}
        </Link>
        {!readOnly && (
          <button type="button" data-testid="cart-clear" onClick={clear} className="font-medium text-black/60 hover:text-[#D30B22]">
            Очистить список
          </button>
        )}
      </div>
    </section>
  );
}
