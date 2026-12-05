// ============================================================================
//  ПЕРЕДАЧА ВЫБРАННЫХ КУРСОВ В СУЩЕСТВУЮЩУЮ ФОРМУ ЗАЯВКИ (/enroll)
//  Файл: src/lib/courseEnrollment.js
// ============================================================================
import { CURRENCY_LABEL, getCourseById } from "../constants/coursesCatalog";
import { formatMoney } from "./coursePricing";

// Текст для поля "course" формы заявки.
//  1 курс  → "Python"  (если выбраны не все модули: "Python (модули: ...)")
//  N курсов→ "Python, Java — скидка 25%, итого: 9 000 ТМТ"
export function buildEnrollOption(pricing) {
  if (!pricing || pricing.count === 0) return null;

  const names = pricing.lines.map((line) => {
    const course = getCourseById(line.courseId);
    const isPartial = course && line.moduleCount < course.modules.length;
    if (!isPartial) return line.title;
    const titles = course.modules.filter((m) => line.moduleIds.includes(m.id)).map((m) => m.title);
    return `${line.title} (модули: ${titles.join("; ")})`;
  });

  if (pricing.count === 1) {
    const value = names[0];
    return { value, label: value };
  }

  const tail = pricing.percent
    ? `скидка ${pricing.percent}%, итого: ${formatMoney(pricing.total)} ${CURRENCY_LABEL}`
    : `итого: ${formatMoney(pricing.total)} ${CURRENCY_LABEL}`;
  const prefix = pricing.isFullPackage ? "Полный пакет: " : "";
  const value = `${prefix}${names.join(", ")} — ${tail}`;
  return { value, label: `Выбрано курсов: ${pricing.count} (${tail})` };
}

// Подробные данные для отправки на бэкенд (если захотите отправлять их вместе с заявкой)
export function buildEnrollPayload(pricing) {
  return {
    courses: pricing.lines.map((line) => ({
      id: line.courseId,
      title: line.title,
      moduleIds: line.moduleIds,
      price: line.subtotal,
    })),
    count: pricing.count,
    subtotal: pricing.subtotal,
    discountPercent: pricing.percent,
    savings: pricing.savings,
    total: pricing.total,
    isFullPackage: pricing.isFullPackage,
  };
}
