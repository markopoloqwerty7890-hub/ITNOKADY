// ============================================================================
//  ДАННЫЕ ЗАЯВКИ ИЗ КОРЗИНЫ
//  Файл: src/lib/courseEnrollment.js
//  Формирует то, что уходит в существующую отправку заявок
//  (submitApplication из src/api/applications.js) со страницы /enroll.
// ============================================================================
import { CURRENCY_LABEL } from "../constants/coursesCatalog";
import { formatMoney } from "./coursePricing";

// Короткий текст для старого поля "course":
// "Python: Основы Python, Продвинутый Python (−25%); Java: Java — курс 1"
export function buildEnrollSummaryText(pricing) {
  return pricing.groups
    .map((g) => {
      const names = g.courses.map((c) => c.title).join(", ");
      return `${g.title}: ${names}${g.percent ? ` (−${g.percent}%)` : ""}`;
    })
    .join("; ");
}

/**
 * Полные данные заявки.
 * @param pricing результат useCourseCart().pricing
 * @param contact { name, phone } — поля формы
 */
export function buildEnrollPayload(pricing, contact = {}) {
  return {
    name: contact.name ?? "",
    phone: contact.phone ?? "",
    course: buildEnrollSummaryText(pricing), // для совместимости со старым полем
    directions: pricing.groups.map((g) => ({
      id: g.directionId,
      title: g.title,
      selectedCount: g.selectedCount, // выбрано курсов в направлении
      totalCourses: g.totalCourses, // всего курсов в направлении
      discountPercent: g.percent, // скидка направления, %
      subtotal: g.subtotal, // без скидки
      savings: g.savings, // экономия
      total: g.total, // итог по направлению
      courses: g.courses.map((c) => ({ id: c.id, title: c.title, price: c.price })),
    })),
    courses: pricing.groups.flatMap((g) =>
      g.courses.map((c) => ({ id: c.id, title: c.title, directionId: g.directionId, direction: g.title, price: c.price })),
    ),
    coursesCount: pricing.count,
    directionsCount: pricing.directionCount,
    subtotal: pricing.subtotal, // общая стоимость без скидок
    savings: pricing.savings, // общая экономия
    total: pricing.total, // итоговая стоимость
    currency: CURRENCY_LABEL,
  };
}

// Для подписи в интерфейсе
export function formatTotalLine(pricing) {
  return `${formatMoney(pricing.total)} ${CURRENCY_LABEL}`;
}
